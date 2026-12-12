// One-off: make this copy of the template a new plugin, then delete this script.
// Usage: node init-plugin.mjs <id> "<Plugin Name>" "<One-line description.>"
import { readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [id, name, description] = process.argv.slice(2);
if (!id || !name || !description || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || /obsidian/i.test(id)) {
	console.error('Usage: node init-plugin.mjs <id> "<Plugin Name>" "<One-line description.>"');
	console.error('The id is lower-case words joined by hyphens, without "obsidian".');
	process.exit(1);
}
const pascal = name.split(/[^A-Za-z0-9]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
const lowerFirst = description[0].toLowerCase() + description.slice(1);

const SKIP = new Set(['node_modules', '.git', 'main.js', 'package-lock.json', 'init-plugin.mjs', 'LICENSE']);
const TEXT = /\.(ts|mts|mjs|json|md|css|yml)$/;

function files(dir) {
	return readdirSync(dir).flatMap((f) => {
		if (SKIP.has(f)) return [];
		const path = join(dir, f);
		return statSync(path).isDirectory() ? files(path) : TEXT.test(f) ? [path] : [];
	});
}

for (const path of files('.')) {
	const before = readFileSync(path, 'utf8');
	let after = before
		.replace(/<!-- template:start -->[\s\S]*?<!-- template:end -->\n/, '')
		.replace(/\bTemplate(?=Plugin\b|Settings\b|SettingTab\b)/g, pascal)
		.replaceAll('template-plugin', id)
		.replaceAll('Template Plugin', name)
		.replaceAll('Template plugin description.', description)
		.replaceAll('template plugin description.', lowerFirst);
	if (path === 'eslint.config.mts') after = after.replace("\t\t'init-plugin.mjs',\n", '');
	if (after !== before) {
		writeFileSync(path, after);
		console.log(`updated ${path}`);
	}
}
unlinkSync('init-plugin.mjs');
console.log(`\n${name} (${id}) is ready. Run: npm install && npm run build && npm run lint && npm test`);
