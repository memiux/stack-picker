const path = require('path');
const fs = require('fs');
const os = require('os');
const { spawn } = require('child_process');

function resolvePlaywright() {
	try { return require('playwright'); } catch {}
	const npxDir = path.join(os.homedir(), '.npm', '_npx');
	if (!fs.existsSync(npxDir)) {
		throw new Error('playwright not found. Run: npx playwright --version to cache it.');
	}
	const candidates = [];
	for (const dir of fs.readdirSync(npxDir)) {
		const pwPath = path.join(npxDir, dir, 'node_modules', 'playwright');
		if (!fs.existsSync(pwPath)) continue;
		try {
			const pkg = JSON.parse(fs.readFileSync(path.join(pwPath, 'package.json'), 'utf8'));
			candidates.push({ version: pkg.version || '0', pwPath });
		} catch {}
	}
	if (candidates.length === 0) {
		throw new Error('playwright not found. Run: npx playwright --version to cache it.');
	}
	// Prefer stable releases (no alpha/beta/rc) over pre-releases; then newest semver
	const stable = candidates.filter(c => !/alpha|beta|rc/i.test(c.version));
	const pool = stable.length > 0 ? stable : candidates;
	pool.sort((a, b) => {
		const pa = a.version.split(/[.-]/).map(Number);
		const pb = b.version.split(/[.-]/).map(Number);
		for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
			const diff = (pb[i] || 0) - (pa[i] || 0);
			if (diff !== 0) return diff;
		}
		return 0;
	});
	return require(pool[0].pwPath);
}

const { chromium } = resolvePlaywright();

const PORT = 8123;
const OUT = path.join(__dirname, 'og-image.png');

(async () => {
	const server = spawn('python3', ['-m', 'http.server', String(PORT)], {
		cwd: __dirname,
		stdio: 'ignore',
	});

	await new Promise(r => setTimeout(r, 900));

	const browser = await chromium.launch();
	const page = await browser.newPage();
	await page.setViewportSize({ width: 1200, height: 630 });
	await page.goto(`http://localhost:${PORT}`, { waitUntil: 'networkidle' });

	await page.evaluate(() => {
		// expandedCats.add('bundler');
		// expandedCats.add('styling');
		toggleSelection('runtime', 'Node.js');
		// toggleSelection('types', 'TypeScript');
		// toggleSelection('bundler', 'Vite');
		toggleSelection('ui', 'React');
		// toggleSelection('meta', 'Next.js');
		toggleSelection('server', 'Hono');
		toggleSelection('styling', 'Tailwind');
		// toggleSelection('testing', 'Vitest');
		// toggleSelection('lint', 'ESLint');
		// toggleSelection('orm', 'Prisma');
		// toggleSelection('deploy', 'Vercel');
	});

	await new Promise(r => setTimeout(r, 300));
	await page.screenshot({ path: OUT });

	await browser.close();
	server.kill();
	console.log(`Saved ${OUT}`);
})().catch(err => {
	console.error(err);
	process.exit(1);
});
