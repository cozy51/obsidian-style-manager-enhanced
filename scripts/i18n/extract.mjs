import ts from 'typescript';

/** Files whose strings belong to upstream and are translated by the build. */
export const isUpstreamSource = (path) =>
	/[\\/]src[\\/]/.test(path) &&
	/\.ts$/.test(path) &&
	!/\.d\.ts$/.test(path) &&
	!/[\\/]src[\\/](test|i18n|enhanced)[\\/]/.test(path) &&
	!/[\\/]infrastructure[\\/]lang[\\/]/.test(path) &&
	!/ReadmeContent\.ts$/.test(path);

/**
 * Places that hold identifiers, values or log messages, never UI text. A
 * context is `method#argument`, `.property`, or the kind of the parent node.
 */
const TECHNICAL = new RegExp(
	'^(' +
		[
			'BinaryExpression(===|!==|==|!=|in)$',
			'CaseClause|ElementAccess|PropertyAccessExpression|ExportDeclaration',
			String.raw`\.(cls|type|id|icon|target|template|color|backgroundColor|key|class|style|value|filename|file|attr|device)$`,
			'log$',
			'(addClass|createDiv|createSpan|createEl|setIcon|setClass|normalizePath|on|off|trigger|register|add|set|has|remove|removeClass|toggleClass|toggle|querySelector|querySelectorAll|closest|setProperty|contains|includes|startsWith|endsWith|indexOf|split|replace|write|validateField|addOption|registerDomEvent|addEventListener|time|timeEnd|matchMedia|processFile|openTab|activateView)#0$',
			'(processFile|register|setAttr)#1$',
			String.raw`get\w*#`,
		].join('|') +
		')'
);

const LOGGERS = /^(Logger|console)$/;

function contextOf(node) {
	let child = node;
	let parent = node.parent;
	// `cond ? 'A' : 'B'` and `'A' + b` are used where the whole expression is.
	while (
		ts.isParenthesizedExpression(parent) ||
		(ts.isConditionalExpression(parent) && parent.condition !== child) ||
		(ts.isBinaryExpression(parent) &&
			['+', '||', '??'].includes(parent.operatorToken.getText()))
	) {
		child = parent;
		parent = parent.parent;
	}
	if (ts.isCallExpression(parent) || ts.isNewExpression(parent)) {
		const callee = parent.expression;
		const isMethod = ts.isPropertyAccessExpression(callee);
		if (isMethod && LOGGERS.test(callee.expression.getText())) return 'log';
		const name = isMethod ? callee.name.text : callee.getText();
		return `${name}#${(parent.arguments ?? []).indexOf(child)}`;
	}
	if (ts.isPropertyAssignment(parent)) return `.${parent.name.getText()}`;
	if (ts.isBinaryExpression(parent)) {
		return `BinaryExpression${parent.operatorToken.getText()}`;
	}
	return ts.SyntaxKind[parent.kind];
}

const isPropertyName = (node) =>
	(ts.isPropertyAssignment(node.parent) && node.parent.name === node) ||
	ts.isImportDeclaration(node.parent) ||
	ts.isLiteralTypeNode(node.parent) ||
	ts.isEnumMember(node.parent);

/**
 * Nodes evaluated once, when the module or an object is created or a command is
 * registered. Their text has to be read later to follow a language change.
 */
function lazyProperty(node) {
	const property = node.parent;
	if (!ts.isPropertyAssignment(property)) return undefined;
	for (let n = property.parent; n; n = n.parent) {
		if (ts.isPropertyDeclaration(n) || ts.isSourceFile(n)) return property;
		if (
			ts.isCallExpression(n) &&
			ts.isPropertyAccessExpression(n.expression) &&
			n.expression.name.text === 'addCommand'
		) {
			return property;
		}
		if (ts.isFunctionLike(n)) return undefined;
	}
	return undefined;
}

/** Runs before the display language is known, and only once. */
function isEvaluatedAtLoad(node) {
	if (lazyProperty(node)) return false;
	for (let n = node.parent; n; n = n.parent) {
		if (ts.isFunctionLike(n)) return false;
	}
	return true;
}

/** Catalog key of a literal: `Hello ${name}` -> 'Hello {0}'. */
function keyOf(node) {
	if (!ts.isTemplateExpression(node)) return node.text;
	return node.templateSpans.reduce(
		(key, span, index) => `${key}{${index}}${span.literal.text}`,
		node.head.text
	);
}

/** Every string of a source file that sits in a place where UI text can be. */
export function extractStrings(path, code) {
	const file = ts.createSourceFile(path, code, ts.ScriptTarget.Latest, true);
	const found = [];
	const visit = (node) => {
		if (
			(ts.isStringLiteralLike(node) || ts.isTemplateExpression(node)) &&
			!isPropertyName(node)
		) {
			const context = contextOf(node);
			if (!TECHNICAL.test(context)) {
				found.push({
					key: keyOf(node),
					context,
					node,
					lazy: lazyProperty(node),
					atLoad: isEvaluatedAtLoad(node),
					line: file.getLineAndCharacterOfPosition(node.getStart()).line + 1,
				});
			}
		}
		ts.forEachChild(node, visit);
	};
	visit(file);
	return found;
}

/** Wraps every string that has a translation in t(). Line numbers are kept. */
export function translateSource(path, code, catalog, importPath) {
	const edits = [];
	for (const { key, node, lazy } of extractStrings(path, code)) {
		if (!Object.prototype.hasOwnProperty.call(catalog, key)) continue;
		// Arguments stay in place, so strings nested in them are handled too.
		if (ts.isTemplateExpression(node)) {
			let position = node.getStart();
			let text = `__t(${JSON.stringify(key)}`;
			for (const span of node.templateSpans) {
				edits.push([position, span.expression.getStart(), `${text}, (`]);
				position = span.expression.getEnd();
				text = ')';
			}
			edits.push([position, node.getEnd(), ')'.repeat(2)]);
		} else {
			edits.push([
				node.getStart(),
				node.getEnd(),
				`__t(${JSON.stringify(key)})`,
			]);
		}
		if (lazy) {
			edits.push([lazy.name.getStart(), lazy.name.getStart(), 'get ']);
			edits.push([lazy.name.getEnd(), node.getStart(), '() { return ']);
			edits.push([node.getEnd(), node.getEnd(), '; }']);
		}
	}
	if (edits.length === 0) return code;

	let result = '';
	let last = 0;
	edits
		.map((edit, index) => [...edit, index])
		.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[3] - b[3])
		.forEach(([start, end, text]) => {
			result += code.slice(last, start) + text;
			last = end;
		});
	return (
		`import { t as __t } from ${JSON.stringify(importPath)};` +
		result +
		code.slice(last)
	);
}
