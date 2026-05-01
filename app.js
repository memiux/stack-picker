// State
const selections = {};
let expandedCats = new Set(["runtime", "ui", "meta"]);
let focusedTool = null;
let searchQuery = "";
let pendingFocus = null;
let _flashTimer = null;
let _scrollObserver = null;

const ICON_PATHS = {
	chevronRight: '<path d="m9 18 6-6-6-6"/>',
	externalLink: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
	x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
	triangleAlert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
	infoCircle: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
};

function icon(name, size = 14) {
	return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]}</svg>`;
}

function getSelectedNames() {
	const names = new Set();
	for (const items of Object.values(selections)) {
		for (const name of items) names.add(name);
	}
	return names;
}

function isToolSelectedAnywhere(toolName) {
	for (const items of Object.values(selections)) {
		if (items.has(toolName)) return true;
	}
	return false;
}

function toggleSelection(catId, toolName) {
	if (!selections[catId]) selections[catId] = new Set();

	const tool = TOOLS.find(t => t.name === toolName);
	if (selections[catId].has(toolName)) {
		selections[catId].delete(toolName);
		if (tool) for (const layer of tool.layers) selections[layer]?.delete(toolName);
	} else {
		selections[catId].add(toolName);
		if (tool) for (const layer of tool.layers) {
			if (!selections[layer]) selections[layer] = new Set();
			selections[layer].add(toolName);
		}
	}

	const affectedLayers = tool ? tool.layers : [catId];
	const nowSelected = isToolSelectedAnywhere(toolName);
	const scrollToKey = nowSelected ? `${catId}:${toolName}` : null;

	const isMultiLayer = tool ? tool.layers.length > 1 : false;
	document.querySelectorAll(`.pill[data-tool="${CSS.escape(toolName)}"]`).forEach(pill => {
		const pc = pill.dataset.cat;
		const sel = !!selections[pc]?.has(toolName);
		pill.classList.toggle('selected', sel);
		pill.classList.toggle('multi-layer', sel && isMultiLayer);
		pill.classList.toggle('cross-highlight', !sel && nowSelected);
		pill.setAttribute('aria-pressed', String(sel));
		pill.classList.remove('pill-toggled');
		void pill.offsetWidth;
		pill.classList.add('pill-toggled');
		pill.addEventListener('animationend', () => pill.classList.remove('pill-toggled'), { once: true });
	});

	for (const layer of affectedLayers) {
		const header = document.querySelector(`.cat-header[data-cat="${layer}"]`);
		if (header) header.closest('.category')?.classList.toggle('has-selection', (selections[layer]?.size ?? 0) > 0);
	}

	renderStack(scrollToKey);
}

function toggleAllCategories() {
	const allExpanded = CATEGORIES.every(c => expandedCats.has(c.id));
	if (allExpanded) expandedCats.clear();
	else CATEGORIES.forEach(c => expandedCats.add(c.id));
	render();
}

function scrollToCategory(catId) {
	if (!expandedCats.has(catId)) {
		expandedCats.add(catId);
		render();
	}
	requestAnimationFrame(() => {
		const el = document.querySelector(`.cat-header[data-cat="${catId}"]`)?.closest('.category');
		if (!el) return;

		if (_scrollObserver) {
			_scrollObserver.disconnect();
			_scrollObserver = null;
		}

		const HEADROOM = 80;
		const BOTTOM_MARGIN = 16;
		const rect = el.getBoundingClientRect();
		if (rect.top >= HEADROOM && rect.bottom <= window.innerHeight - BOTTOM_MARGIN) {
			flashElement(el);
			return;
		}
		const fitsInViewport = el.offsetHeight <= window.innerHeight - HEADROOM - BOTTOM_MARGIN;
		const targetTop = (!fitsInViewport || rect.top < HEADROOM)
			? window.scrollY + rect.top - HEADROOM
			: window.scrollY + rect.bottom - (window.innerHeight - BOTTOM_MARGIN);
		window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
		_scrollObserver = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) {
				_scrollObserver.disconnect();
				_scrollObserver = null;
				flashElement(el);
			}
		}, { threshold: 0.2 });
		_scrollObserver.observe(el);
	});
}

function flashElement(el, cls = 'scroll-flash') {
	if (_flashTimer) {
		clearTimeout(_flashTimer.timerId);
		if (_flashTimer.el !== el) _flashTimer.el.classList.remove(_flashTimer.cls);
	}
	el.classList.remove(cls);
	void el.offsetWidth;
	el.classList.add(cls);
	_flashTimer = {
		timerId: setTimeout(() => {
			el.classList.remove(cls);
			_flashTimer = null;
		}, 900),
		el,
		cls,
	};
}

function toggleCategory(catId) {
	const opening = !expandedCats.has(catId);
	if (opening) expandedCats.add(catId);
	else expandedCats.delete(catId);
	render();
	if (opening) {
		const body = document.querySelector(`.cat-header[data-cat="${catId}"]`)
			?.closest('.category')?.querySelector('.cat-body');
		if (body) {
			body.classList.add('opening');
			setTimeout(() => body.classList.remove('opening'), 200);
		}
		requestAnimationFrame(() => {
			const el = document.querySelector(`.cat-header[data-cat="${catId}"]`)?.closest('.category');
			if (!el) return;
			const HEADROOM = 80;
			const MARGIN = 16;
			const rect = el.getBoundingClientRect();
			const viewTop = HEADROOM;
			const viewBottom = window.innerHeight - MARGIN;
			if (rect.top >= viewTop && rect.bottom <= viewBottom) return;
			const fitsInViewport = el.offsetHeight <= viewBottom - viewTop;
			const scrollY = fitsInViewport && rect.bottom > viewBottom
				? window.scrollY + rect.bottom - viewBottom
				: window.scrollY + rect.top - viewTop;
			window.scrollTo({ top: Math.max(0, scrollY), behavior: 'smooth' });
		});
	}
}

function setFocus(toolName) {
	const overlay = document.getElementById('detail-overlay');
	const sheet = document.getElementById('detail-sheet');
	if (!toolName || focusedTool === toolName) {
		focusedTool = null;
		if (overlay.classList.contains('open')) {
			overlay.classList.add('closing');
			overlay.addEventListener('animationend', (e) => {
				if (e.animationName === 'fadeOut') overlay.classList.remove('open', 'closing');
			}, { once: true });
		}
		return;
	}
	focusedTool = toolName;
	const tool = TOOLS.find(t => t.name === toolName);
	if (!tool) return;
	const layerNames = tool.layers.map(lid => CATEGORIES.find(c => c.id === lid)?.name || lid);
	const url = URLS[tool.name];
	let html = '';
	html += `<div class="d-header"><div class="d-name">${tool.name}</div><button class="d-close" onclick="setFocus(null)" aria-label="Close">${icon('x', 16)}</button></div>`;
	html += `<div class="d-desc">${tool.desc}</div>`;
	if (tool.layers.length > 1) {
		html += `<div class="d-row"><span class="d-label">Layers</span><div class="d-chips">${layerNames.map(n => `<span class="d-chip">${n}</span>`).join('')}</div></div>`;
	}
	if (tool.alts) {
		html += `<div class="d-row"><span class="d-label">Alts</span><span class="d-alts">${tool.alts}</span></div>`;
	}
	if (url) {
		html += `<div class="d-row" style="margin-top:8px"><a class="d-link" href="${url}" target="_blank" rel="noopener">${url.replace(/^https?:\/\/(www\.)?/, '')} ${icon('externalLink', 11)}</a></div>`;
	}
	sheet.innerHTML = html;
	overlay.classList.remove('closing');
	overlay.classList.add('open');
}

function clearAll() {
	for (const key of Object.keys(selections)) selections[key] = new Set();
	setFocus(null);
	render();
}

function applyPreset(id) {
	const preset = PRESETS.find(p => p.id === id);
	if (!preset) return;
	const btn = document.querySelector(`.preset-btn[data-preset="${id}"]`);
	if (btn) {
		btn.classList.remove('preset-pressing');
		void btn.offsetWidth;
		btn.classList.add('preset-pressing');
		btn.addEventListener('animationend', () => btn.classList.remove('preset-pressing'), { once: true });
	}
	for (const key of Object.keys(selections)) delete selections[key];
	for (const name of preset.tools) {
		const tool = TOOLS.find(t => t.name === name);
		if (!tool) continue;
		for (const layer of tool.layers) {
			if (!selections[layer]) selections[layer] = new Set();
			selections[layer].add(name);
		}
	}
	render();
}

function spawnParticles(x, y) {
	const palette = [
		{ color: '#F7DF1E', glow: 'rgba(247, 223, 30, 0.75)' },
		{ color: '#56C870', glow: 'rgba(86, 200, 112, 0.75)' },
		{ color: '#FF9800', glow: 'rgba(255, 152, 0, 0.75)' },
		{ color: '#61DAFB', glow: 'rgba(97, 218, 251, 0.75)' },
		{ color: '#FFE566', glow: 'rgba(255, 229, 102, 0.70)' }
	];
	const shapes = ['p-sparkle', 'p-sparkle', 'p-star', 'p-dot', 'p-dot'];
	const easings = [
		'cubic-bezier(0.22,0.61,0.36,1)',
		'cubic-bezier(0.34,1.56,0.64,1)',
		'cubic-bezier(0.16,1,0.3,1)'
	];
	for (let i = 0; i < 16; i++) {
		const el = document.createElement('span');
		const shape = shapes[Math.floor(Math.random() * shapes.length)];
		el.className = 'burst-particle ' + shape;
		const angle = Math.random() * Math.PI * 2;
		const dist  = 45 + Math.random() * 90;
		const size  = shape === 'p-dot' ? 3 + Math.random() * 3 : 6 + Math.random() * 6;
		const dur   = 2.25 + Math.random() * 0.45;
		const delay = Math.random() * 0.08;
		const tone  = palette[Math.floor(Math.random() * palette.length)];
		el.style.cssText = [
			`left:${x}px`, `top:${y}px`,
			`width:${size}px`, `height:${size}px`,
			`background:${tone.color}`,
			`--glow:${tone.glow}`,
			`--dx:${Math.round(Math.cos(angle) * dist)}px`,
			`--dy:${Math.round(Math.sin(angle) * dist)}px`,
			`--dur:${dur}s`,
			`--ease:${easings[Math.floor(Math.random() * easings.length)]}`,
			`animation-delay:${delay}s`,
			`margin-left:${-size/2}px`, `margin-top:${-size/2}px`
		].join(';');
		document.body.appendChild(el);
		setTimeout(() => el.remove(), (dur + delay) * 1000 + 50);
	}
}

function copyStack(event) {
	const btn = document.querySelector('.stack-copy');
	if (btn.classList.contains('copying')) return;

	const lines = [];
	for (const cat of CATEGORIES) {
		const catSel = selections[cat.id];
		if (!catSel || catSel.size === 0) continue;
		lines.push(`${cat.name}: ${[...catSel].join(', ')}`);
	}
	const text = lines.join('\n');
	if (!text) return;

	const original = btn.textContent;
	btn.classList.add('copying');
	if (event && event.clientX) spawnParticles(event.clientX, event.clientY);

	const onSuccess = () => {
		btn.textContent = 'copied!';
		setTimeout(() => {
			btn.textContent = original;
			btn.classList.remove('copying');
		}, 900);
	};
	const onError = () => {
		btn.textContent = original;
		btn.classList.remove('copying');
	};

	const fallbackCopy = () => {
		const ta = document.createElement('textarea');
		ta.value = text;
		ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
		document.body.appendChild(ta);
		ta.focus();
		ta.select();
		try {
			const ok = document.execCommand('copy');
			document.body.removeChild(ta);
			ok ? onSuccess() : onError();
		} catch {
			document.body.removeChild(ta);
			onError();
		}
	};

	try {
		navigator.clipboard.writeText(text).then(onSuccess).catch(fallbackCopy);
	} catch {
		fallbackCopy();
	}
}

function isFuzzySubsequence(query, target) {
	let qi = 0;
	for (let ti = 0; ti < target.length && qi < query.length; ti++) {
		if (target[ti] === query[qi]) qi++;
	}
	return qi === query.length;
}

function fuzzyScore(query, tool) {
	const q      = query.toLowerCase();
	const name   = tool.name.toLowerCase();
	const desc   = tool.desc.toLowerCase();
	const acronym = tool.name.replace(/([A-Z])/g, ' $1').trim().split(/\s+/).map(w => w[0].toLowerCase()).join('');
	if (name === q)                                        return 100;
	if (name.startsWith(q))                               return 90;
	if (name.includes(q))                                 return 80;
	if (desc.includes(q))                                 return 75;
	if (acronym === q)                                    return 70;
	if (acronym.includes(q))                              return 60;
	if (q.length >= 3 && isFuzzySubsequence(q, name))    return 50;
	if (q.length >= 3 && isFuzzySubsequence(q, desc))    return 40;
	return 0;
}

function handleSearch(query) {
	searchQuery = query.toLowerCase().trim();
	const clearBtn = document.getElementById("search-clear");
	if (clearBtn) clearBtn.classList.toggle("visible", query.length > 0);
	if (searchQuery) {
		for (const cat of CATEGORIES) {
			const tools = TOOLS.filter(t => t.layers.includes(cat.id));
			if (tools.some(t => fuzzyScore(searchQuery, t) > 0)) {
				expandedCats.add(cat.id);
			}
		}
	}
	render();
}

function clearSearch() {
	const searchEl = document.getElementById("search");
	searchEl.value = "";
	handleSearch("");
	searchEl.focus();
}

function debounce(fn, ms) {
	let t;
	return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}
const debouncedSearch = debounce(handleSearch, 90);

function handlePillKey(event, catId, toolName) {
	if (event.key === "Enter") {
		event.preventDefault();
		event.stopPropagation();
		toggleSelection(catId, toolName);
	} else if (event.key === " ") {
		event.preventDefault();
		event.stopPropagation();
		setFocus(toolName);
	} else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
		if (event.metaKey || event.ctrlKey || event.altKey) return;
		event.preventDefault();
		event.stopPropagation();
		const pills = Array.from(event.target.closest(".cat-items").querySelectorAll(".pill"));
		const idx = pills.indexOf(event.target);
		const next = event.key === "ArrowRight"
			? pills[(idx + 1) % pills.length]
			: pills[(idx - 1 + pills.length) % pills.length];
		next.focus();
	} else if (event.key === "ArrowUp") {
		if (event.metaKey || event.ctrlKey || event.altKey) return;
		event.preventDefault();
		event.stopPropagation();
		const header = event.target.closest(".category").querySelector(".cat-header");
		if (header) header.focus();
	} else if (event.key === "ArrowDown") {
		if (event.metaKey || event.ctrlKey || event.altKey) return;
		event.preventDefault();
		event.stopPropagation();
		const headers = Array.from(document.querySelectorAll(".cat-header"));
		const myHeader = event.target.closest(".category").querySelector(".cat-header");
		const idx = headers.indexOf(myHeader);
		if (idx < headers.length - 1) headers[idx + 1].focus();
	}
}

function handleHeaderKey(event, catId) {
	if (event.key === "Enter" || event.key === " ") {
		event.preventDefault();
		event.stopPropagation();
		pendingFocus = { type: "header", catId };
		toggleCategory(catId);
	} else if (event.key === "ArrowDown") {
		if (event.metaKey || event.ctrlKey || event.altKey) return;
		event.preventDefault();
		const headers = Array.from(document.querySelectorAll(".cat-header"));
		const idx = headers.findIndex(h => h.dataset.cat === catId);
		if (idx < headers.length - 1) headers[idx + 1].focus();
	} else if (event.key === "ArrowUp") {
		if (event.metaKey || event.ctrlKey || event.altKey) return;
		event.preventDefault();
		const headers = Array.from(document.querySelectorAll(".cat-header"));
		const idx = headers.findIndex(h => h.dataset.cat === catId);
		if (idx > 0) headers[idx - 1].focus();
	} else if (event.key === "ArrowRight") {
		if (event.metaKey || event.ctrlKey || event.altKey) return;
		event.preventDefault();
		if (!expandedCats.has(catId)) {
			pendingFocus = { type: "firstPill", catId };
			toggleCategory(catId);
		} else {
			const pill = event.target.closest(".category").querySelector(".pill");
			if (pill) pill.focus();
		}
	} else if (event.key === "ArrowLeft") {
		if (event.metaKey || event.ctrlKey || event.altKey) return;
		event.preventDefault();
		if (expandedCats.has(catId)) {
			pendingFocus = { type: "header", catId };
			toggleCategory(catId);
		}
	}
}

function getWarnings() {
	const selected = getSelectedNames();
	if (selected.size === 0) return [];
	const warnings = [];
	const seen = new Set();

	for (const rule of CONFLICTS) {
		if (!selected.has(rule.tool)) continue;

		if (rule.requires) {
			const met = rule.requires.some(dep => selected.has(dep));
			if (!met) {
				const key = `req:${rule.tool}`;
				if (!seen.has(key)) {
					seen.add(key);
					warnings.push({ tool: rule.tool, msg: rule.msg, type: "missing", needs: rule.requires });
				}
			}
		}

		if (rule.requiresAny) {
			const met = rule.requiresAny.some(dep => selected.has(dep));
			if (!met) {
				const key = `reqany:${rule.tool}`;
				if (!seen.has(key)) {
					seen.add(key);
					warnings.push({ tool: rule.tool, msg: rule.msg, type: "missing", needs: rule.requiresAny });
				}
			}
		}

		if (rule.warns) {
			const active = rule.warns.filter(other => selected.has(other));
			if (active.length > 0) {
				const key = `warn:${rule.tool}`;
				if (!seen.has(key)) {
					seen.add(key);
					warnings.push({ tool: rule.tool, msg: rule.msg, type: "overlap", conflictsWith: active });
				}
			}
		}

		if (rule.requiresNone && rule.conflictsWithAny) {
			const active = rule.conflictsWithAny.filter(dep => selected.has(dep));
			if (active.length > 0) {
				const key = `none:${rule.tool}`;
				if (!seen.has(key)) {
					seen.add(key);
					warnings.push({ tool: rule.tool, msg: rule.msg, type: "overlap", conflictsWith: active });
				}
			}
		}
	}

	return warnings;
}

function render() {
	const catsEl = document.getElementById("categories");
	const selectedNames = getSelectedNames();

	let catsToRender;
	if (searchQuery) {
		catsToRender = CATEGORIES.map(cat => {
			const tools = TOOLS.filter(t => t.layers.includes(cat.id));
			const scored = tools
				.map(t => ({ tool: t, score: fuzzyScore(searchQuery, t) }))
				.filter(({ score }) => score > 0);
			if (scored.length === 0) return null;
			scored.sort((a, b) => b.score - a.score);
			return { cat, catScore: scored[0].score, filteredTools: scored.map(({ tool }) => tool) };
		}).filter(Boolean);
		catsToRender.sort((a, b) => b.catScore - a.catScore);
	} else {
		catsToRender = CATEGORIES.map(cat => ({
			cat, filteredTools: TOOLS.filter(t => t.layers.includes(cat.id))
		}));
	}

	let html = "";
	for (const { cat, filteredTools } of catsToRender) {
		const isOpen = expandedCats.has(cat.id);
		const catSelections = selections[cat.id] || new Set();
		const hasSel = catSelections.size > 0;
		const isOverlap = (t) => t.layers.length > 1;
		const isCrossHighlight = (t) => {
			if (catSelections.has(t.name)) return false;
			return isToolSelectedAnywhere(t.name);
		};

		html += `<div class="category ${isOpen ? "open" : ""} ${hasSel ? "has-selection" : ""}">`;
		html += `<div class="cat-header" data-cat="${cat.id}" tabindex="0" role="button" aria-expanded="${isOpen}" onclick="toggleCategory('${cat.id}')" onkeydown="handleHeaderKey(event, '${cat.id}')">`;
		html += `<span class="cat-arrow">${icon('chevronRight', 12)}</span>`;
		html += `<span class="cat-name">${cat.name}</span>`;
		html += `<span class="cat-desc">${cat.desc}</span>`;
		html += `</div>`;

		html += `<div class="cat-body">`;
		const note = NOTES[cat.id];
		if (note) html += `<div class="cat-note">${note}</div>`;
		html += `<div class="cat-items">`;
		for (const tool of filteredTools) {
			const selected = catSelections.has(tool.name);
			const cross = isCrossHighlight(tool);
			const overlap = isOverlap(tool);
			const cls = ["pill"];
			if (selected) cls.push("selected");
			if (selected && tool.layers.length > 1) cls.push("multi-layer");
			if (cross) cls.push("cross-highlight");

			const escapedQ = tool.name.replace(/"/g, '&quot;');
			const escapedA = tool.name.replace(/'/g, "\\'");
			html += `<span class="${cls.join(" ")}" data-cat="${cat.id}" data-tool="${escapedQ}" tabindex="0" role="button" aria-pressed="${selected}" onclick="event.stopPropagation(); toggleSelection('${cat.id}', '${escapedA}')" onkeydown="handlePillKey(event, '${cat.id}', '${escapedA}')">`;
			html += tool.name;
			html += `<button class="pill-info" onclick="event.stopPropagation(); setFocus('${escapedA}')" tabindex="-1" aria-label="Details for ${escapedQ}">${icon('infoCircle', 12)}</button>`;
			html += `</span>`;
		}
		html += `</div>`;
		html += `</div></div>`;
	}

	// Save focus before DOM rebuild
	const active = document.activeElement;
	let savedFocus = pendingFocus;
	if (!savedFocus && active) {
		if (active.dataset && active.dataset.tool) {
			savedFocus = { type: "pill", catId: active.dataset.cat, tool: active.dataset.tool };
		} else if (active.dataset && active.dataset.cat && active.classList.contains("cat-header")) {
			savedFocus = { type: "header", catId: active.dataset.cat };
		}
	}
	pendingFocus = null;

	catsEl.innerHTML = html;
	catsEl.querySelectorAll('.cat-header').forEach(h => h.classList.add('instant'));
	requestAnimationFrame(() => requestAnimationFrame(() =>
		catsEl.querySelectorAll('.cat-header').forEach(h => h.classList.remove('instant'))
	));

	// Restore focus after DOM rebuild
	if (savedFocus) {
		if (savedFocus.type === "pill") {
			const el = catsEl.querySelector(`.pill[data-cat="${savedFocus.catId}"][data-tool="${CSS.escape(savedFocus.tool)}"]`);
			if (el) el.focus();
		} else if (savedFocus.type === "header") {
			const el = catsEl.querySelector(`.cat-header[data-cat="${savedFocus.catId}"]`);
			if (el) el.focus();
		} else if (savedFocus.type === "firstPill") {
			const cat = catsEl.querySelector(`.cat-header[data-cat="${savedFocus.catId}"]`);
			if (cat) {
				const pill = cat.closest(".category").querySelector(".pill");
				if (pill) pill.focus();
				else cat.focus();
			}
		}
	}

	const expandAllBtn = document.getElementById('expand-all-btn');
	if (expandAllBtn) {
		const allExpanded = CATEGORIES.every(c => expandedCats.has(c.id));
		expandAllBtn.textContent = allExpanded ? 'collapse all' : 'expand all';
	}

	renderStack();
}

function renderStack(scrollToKey) {
	const stackItemsEl = document.getElementById("stack-items");
	const stackCountEl = document.getElementById("stack-count");
	const stackActionsEl = document.getElementById("stack-actions");

	const allSelected = [];
	for (const cat of CATEGORIES) {
		const catSel = selections[cat.id] || new Set();
		for (const name of catSel) {
			allSelected.push({ name, catId: cat.id, catName: cat.name });
		}
	}

	if (allSelected.length > 0) {
		const uniqueTools = new Set(allSelected.map(i => i.name));
		stackCountEl.textContent = `${uniqueTools.size} tool${uniqueTools.size !== 1 ? "s" : ""} across ${allSelected.length} layer${allSelected.length !== 1 ? "s" : ""}`;

		const groups = [];
		for (const cat of CATEGORIES) {
			const catSel = selections[cat.id];
			if (!catSel || catSel.size === 0) continue;
			groups.push({ cat, tools: [...catSel] });
		}

		stackItemsEl.innerHTML = groups.map(({ cat, tools }) =>
			`<div class="stack-group">` +
			`<span class="stack-group-label" onclick="scrollToCategory('${cat.id}')">${cat.name}</span>` +
			`<div class="stack-group-chips">` +
			tools.map(name => {
				const chipTool = TOOLS.find(t => t.name === name);
				const chipCls = chipTool && chipTool.layers.length > 1 ? ' multi-layer' : '';
				return `<span class="stack-chip${chipCls}" data-key="${cat.id}:${name}">` +
				`<span class="chip-name" onclick="scrollToCategory('${cat.id}')">${name}</span>` +
				`<span class="chip-remove" onclick="removeFromStackCat('${cat.id}', '${name.replace(/'/g, "\\'")}')">${icon('x', 10)}</span>` +
				`</span>`;
			}).join("") +
			`</div></div>`
		).join("");

		if (scrollToKey) {
			const el = stackItemsEl.querySelector(`.stack-chip[data-key="${scrollToKey}"]`);
			if (el) {
				const cRect = stackItemsEl.getBoundingClientRect();
				const eRect = el.getBoundingClientRect();
				const CHIP_HEADROOM = 12;
				if (eRect.bottom > cRect.bottom) stackItemsEl.scrollTop += eRect.bottom - cRect.bottom + CHIP_HEADROOM;
				else if (eRect.top < cRect.top) stackItemsEl.scrollTop -= cRect.top - eRect.top + CHIP_HEADROOM;
				el.classList.add('chip-entering');
				el.addEventListener('animationend', () => el.classList.remove('chip-entering'), { once: true });
				requestAnimationFrame(() => flashElement(el, 'chip-flash'));
			}
		}

		stackActionsEl.style.display = "";
	} else {
		stackCountEl.textContent = "";
		stackItemsEl.innerHTML = '<span class="stack-empty">No tools selected yet</span>';
		stackActionsEl.style.display = "none";
	}

	const warningsEl = document.getElementById("stack-warnings");
	const warnings = getWarnings();

	if (warnings.length > 0) {
		const existingWarningKeys = new Set([...warningsEl.querySelectorAll('.stack-warning[data-key]')].map(el => el.dataset.key));
		warningsEl.innerHTML = warnings.map(w => {
			let catId = null;
			if (w.type === 'missing') {
				const entry = TOOLS.find(t => t.name === w.needs[0]);
				catId = entry ? entry.layers[0] : null;
			} else {
				const entry = TOOLS.find(t => t.name === w.tool);
				const other = TOOLS.find(t => t.name === w.conflictsWith[0]);
				if (entry && other) catId = entry.layers.find(l => other.layers.includes(l)) || entry.layers[0];
			}
			const clickAttr = catId ? `onclick="scrollToCategory('${catId}')" style="cursor:pointer"` : "";
			return `<div class="stack-warning" data-key="${w.tool}" ${clickAttr}><span class="sw-icon">${icon('triangleAlert', 12)}</span> <strong>${w.tool}</strong>: ${w.msg}</div>`;
		}).join("");
		warningsEl.querySelectorAll('.stack-warning[data-key]').forEach(el => {
			if (existingWarningKeys.has(el.dataset.key)) el.style.animation = 'none';
		});
		warningsEl.style.display = "";
	} else {
		warningsEl.innerHTML = "";
		warningsEl.style.display = "none";
	}

	pushHash();
}

function removeFromStackCat(catId, toolName) {
	if (selections[catId]) selections[catId].delete(toolName);
	render();
}

function encodeHash() {
	const pairs = [];
	for (const cat of CATEGORIES) {
		const sel = selections[cat.id];
		if (!sel || sel.size === 0) continue;
		for (const name of sel) pairs.push(`${cat.id}:${name}`);
	}
	return pairs.length ? btoa(pairs.join(',')) : '';
}

function decodeHash(raw) {
	if (!raw) return;
	try {
		const decoded = atob(raw);
		for (const pair of decoded.split(',')) {
			const sep = pair.indexOf(':');
			if (sep < 1) continue;
			const catId = pair.slice(0, sep);
			const toolName = pair.slice(sep + 1);
			if (!CATEGORIES.find(c => c.id === catId)) continue;
			if (!TOOLS.find(t => t.name === toolName)) continue;
			if (!selections[catId]) selections[catId] = new Set();
			selections[catId].add(toolName);
		}
	} catch {}
}

function pushHash() {
	const encoded = encodeHash();
	const target = encoded ? `#${encoded}` : location.pathname + location.search;
	if (location.hash.slice(1) !== encoded) history.replaceState(null, '', target);
}

const SHORTCUTS = [
	{ key: '/', desc: 'Focus search' },
	{ key: 'Escape', desc: 'Close panel / clear search' },
	{ key: 'Enter', desc: 'Toggle selection (on tool)' },
	{ key: 'Space', desc: 'Open tool details (on tool)' },
	{ key: '← / →', desc: 'Navigate tools in category' },
	{ key: '↑ / ↓', desc: 'Navigate categories' },
	{ key: '→ on header', desc: 'Expand / enter category' },
	{ key: '← on header', desc: 'Collapse category' },
	{ key: 'e', desc: 'Expand / collapse all categories' },
	{ key: '?', desc: 'Open this help panel' },
];

function openShortcuts() {
	const overlay = document.getElementById('shortcuts-overlay');
	const body = document.getElementById('shortcuts-body');
	body.innerHTML = SHORTCUTS.map(s =>
		`<div class="shortcut-row"><span class="shortcut-desc">${s.desc}</span><span class="shortcut-key">${s.key}</span></div>`
	).join('') + `<div class="shortcuts-section-label">Color Legend</div>` + [
		{ bg: 'var(--bg-card)', border: 'var(--border)', desc: 'Not selected' },
		{ bg: 'var(--accent-dim)', border: 'var(--accent)', desc: 'Selected' },
		{ bg: 'var(--amber-dim)', border: 'var(--amber)', desc: 'Selected · spans multiple layers' },
		{ bg: 'var(--teal-dim)', border: 'var(--teal)', desc: 'Also in another selected category' },
	].map(l =>
		`<div class="legend-row"><span class="legend-swatch" style="background:${l.bg};border:2px solid ${l.border}"></span><span class="legend-desc">${l.desc}</span></div>`
	).join('');
	overlay.classList.remove('closing');
	overlay.classList.add('open');
}

function closeShortcuts() {
	const overlay = document.getElementById('shortcuts-overlay');
	overlay.classList.add('closing');
	overlay.addEventListener('animationend', (e) => {
		if (e.animationName === 'fadeOut') overlay.classList.remove('open', 'closing');
	}, { once: true });
}

function renderPresets() {
	const el = document.getElementById('presets');
	if (!el) return;
	el.innerHTML = `<span class="presets-label">quick start</span>` +
		PRESETS.map(p => `<button class="preset-btn" data-preset="${p.id}" onclick="applyPreset('${p.id}')">${p.label}</button>`).join('');
}

document.addEventListener("keydown", (event) => {
	const searchEl = document.getElementById("search");
	const inInput = document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA";

	if (event.key === "Escape") {
		const shortcutsOverlay = document.getElementById('shortcuts-overlay');
		if (shortcutsOverlay.classList.contains('open')) {
			closeShortcuts();
		} else if (focusedTool) {
			setFocus(null);
		} else if (document.activeElement === searchEl) {
			if (searchEl.value) {
				searchEl.value = "";
				handleSearch("");
			}
			searchEl.blur();
		}
		return;
	}

	if (event.metaKey || event.ctrlKey || event.altKey) return;

	if (event.key === "/" && !inInput) {
		event.preventDefault();
		searchEl.focus();
		return;
	}

	if (event.key === "e" && !inInput) {
		event.preventDefault();
		toggleAllCategories();
		return;
	}

	if (event.key === "?" && !inInput) {
		event.preventDefault();
		const shortcutsOverlay = document.getElementById('shortcuts-overlay');
		if (shortcutsOverlay.classList.contains('open')) closeShortcuts();
		else openShortcuts();
		return;
	}
});

decodeHash(location.hash.slice(1));
renderPresets();
render();

window.addEventListener('hashchange', () => {
	for (const key of Object.keys(selections)) delete selections[key];
	decodeHash(location.hash.slice(1));
	render();
});
