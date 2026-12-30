// Generates README.md and the light/dark SVG panels in assets/.
// Edit the content below, then run: node scripts/build-profile.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const site = 'https://himanshu31shr.github.io/portfolio';
const email = 'mailto:himanshu31shr@gmail.com';
const linkedin = 'https://www.linkedin.com/in/himanshu31shr';

// ---------- Content ----------

const hero = {
  eyebrow: 'SENIOR SOFTWARE ENGINEER',
  title: ['Distributed systems.', 'Agentic AI workflows.'],
  subtitle: ['I design backend platforms that scale and the', 'AI agents that help engineering teams ship them.'],
  metrics: [
    ['10+', 'years building systems'],
    ['1M+', 'users served'],
    ['99.9%', 'production uptime'],
    ['6+ hrs', 'saved weekly per engineer'],
  ],
};

const intro =
  "I'm Himanshu, a software engineer focused on system design. As co-founder and head of engineering at **ByajBook**, I took a fintech platform from a monolith to event-driven microservices on AWS. Later, at **Incubyte**, I built agentic workflows into CI/CD for enterprise teams. My focus is where those meet: bringing distributed-systems discipline to AI agents in production.";

const links = [
  { id: 'portfolio', label: 'Portfolio', icon: 'globe', href: `${site}/`, primary: true },
  { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', href: linkedin },
  { id: 'writing', label: 'Writing', icon: 'pen', href: `${site}/blog/` },
  { id: 'email', label: 'Email', icon: 'mail', href: email },
];

const focus = [
  { icon: 'network', tone: 'indigo', title: 'Distributed systems', body: 'Microservices, event-driven workflows, and incremental migrations off monoliths.', tags: ['Event-driven', 'Microservices', 'Caching'] },
  { icon: 'pr', tone: 'cyan', title: 'Agentic software delivery', body: 'Agents that open pull requests and review code, with automated quality gates and human review.', tags: ['Agentic CI/CD', 'AI code review', 'Guardrails'] },
  { icon: 'cpu', tone: 'violet', title: 'Agent tooling & context', body: 'Typed MCP tools, retrieval pipelines, and lean context so agents act reliably at lower cost.', tags: ['MCP', 'Context engineering', 'RAG'] },
  { icon: 'pulse', tone: 'green', title: 'Reliability & observability', body: 'SLO-based alerting, distributed tracing, and traffic controls that hold up under load.', tags: ['SLOs', 'Tracing', 'Rate limiting'] },
];

const projects = [
  { id: 'byajbook', tone: 'indigo', kind: 'FINTECH PLATFORM', title: 'ByajBook microservices', body: 'Incrementally moved a lending monolith to services on AWS ECS, with 99.9% uptime.', result: '35% lower infra cost', stack: 'Node.js · AWS ECS', href: `${site}/blog/scaling-fintech-microservices/` },
  { id: 'mcp', tone: 'violet', kind: 'OPEN SOURCE', title: 'LinkedIn MCP server', body: 'Gives AI agents 20 schema-validated tools for LinkedIn. Published on npm with provenance.', result: '20 MCP tools', stack: 'TypeScript · MCP', href: 'https://github.com/himanshu31shr/linkedin-mcp-server' },
  { id: 'cicd', tone: 'cyan', kind: 'AGENTIC DELIVERY', title: 'Agentic CI/CD pipeline', body: 'Agents draft pull requests and run architecture, security, and performance reviews in CI.', result: '6+ hrs saved weekly', stack: 'Claude Code · CI/CD', href: `${site}/blog/agentic-cicd-workflows/` },
  { id: 'credit', tone: 'green', kind: 'WORKFLOW ENGINE', title: 'Credit ops automation', body: 'Turns credit bureau events into async, data-driven workflows without manual setup.', result: '50% lower system load', stack: 'Node.js · RabbitMQ', href: `${site}/case-studies/credit-ops-automation/` },
];

const stack = [
  ['AI engineering', 'violet', ['Claude Code', 'Claude API', 'Cursor', 'MCP', 'LangChain', 'RAG']],
  ['Backend & data', 'indigo', ['TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'RabbitMQ']],
  ['Cloud & ops', 'cyan', ['AWS', 'Docker', 'Terraform', 'GitHub Actions', 'OpenTelemetry', 'Datadog']],
  ['Web & testing', 'green', ['React', 'Next.js', 'Angular', 'Playwright', 'Vitest']],
];

const writing = [
  { id: 'context', tone: 'violet', topic: 'CONTEXT ENGINEERING', title: 'Cutting agent token use by filtering tool output', slug: 'stop-feeding-your-llm-raw-command-output-how-rtk-cuts-tool' },
  { id: 'orchestration', tone: 'cyan', topic: 'AGENT ORCHESTRATION', title: 'Directing AI agents across three workstreams', slug: 'the-tech-lead-s-new-job-directing-ai-agents-across-3-workstr' },
  { id: 'resilience', tone: 'indigo', topic: 'RESILIENCE', title: 'Rate limits and request signing as reliability controls', slug: '4-when-reliability-meets-abuse-rate-limits-and-request-signi' },
  { id: 'observability', tone: 'green', topic: 'OBSERVABILITY', title: 'The three-layer observability stack that cut MTTR by 30%', slug: '3-layer-observability-stack' },
];

const footer = { title: "Let's build something that scales.", body: 'Talk to me about distributed systems, platform architecture, or agentic engineering.' };

// ---------- Design tokens ----------

const themes = {
  dark: { bg: '#0f111a', panel: '#151824', chip: '#1c2030', line: '#272c3d', text: '#f1f2f7', muted: '#a3a8ba', faint: '#7d8398', glow: 0.28, indigo: '#8b93ff', cyan: '#38cfe8', violet: '#b394ff', green: '#3fd6a0', solid: '#5b5ff0' },
  light: { bg: '#f8f9fc', panel: '#ffffff', chip: '#f1f3f8', line: '#e1e4ee', text: '#141726', muted: '#525a70', faint: '#6b7389', glow: 0.16, indigo: '#4f46e5', cyan: '#0e7490', violet: '#7c3aed', green: '#047857', solid: '#4f46e5' },
};

const icons = {
  network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/>',
  pr: '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7M6 9v12"/>',
  cpu: '<path d="M12 20v2M12 2v2M17 20v2M17 2v2M2 12h2M2 17h2M2 7h2M20 12h2M20 17h2M20 7h2M7 20v2M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
  pulse: '<path d="M22 12h-3l-3 9L9 3l-3 9H2"/>',
  arrow: '<path d="M7 7h10v10M7 17 17 7"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pen: '<path d="M13 21h8M21.2 6.8a2.8 2.8 0 0 0-4-4L3.8 16.2 2 22l5.8-1.8z"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
};

// ---------- SVG helpers ----------

const W = 840;
const glyph = [28,29,47,63,64,98,64,30,36,36,50,66,29,46,29,36,63,41,61,62,65,59,62,57,62,62,29,30,66,66,66,51,97,69,65,73,72,60,59,75,74,27,57,67,57,90,75,76,64,76,64,64,65,74,69,99,68,68,63,36,36,36,47,46,32,56,61,57,61,58,37,61,59,24,24,55,24,88,59,60,61,61,38,53,33,59,56,82,55,56,55,43,33,43,66];
const measure = (s, size, weight = 400) => ([...s].reduce((n, c) => n + (glyph[c.charCodeAt(0) - 32] ?? 60), 0) / 100) * size * (weight >= 600 ? 1.04 : 1);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r = (n) => Math.round(n * 10) / 10;

function wrap(s, size, max) {
  const lines = [''];
  for (const word of s.split(' ')) {
    const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
    if (measure(next, size) > max && lines.at(-1)) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  return lines;
}

const text = (x, y, s, { size = 14, weight = 400, fill, mono, anchor, spacing } = {}) =>
  `<text x="${r(x)}" y="${r(y)}" font-size="${size}" font-weight="${weight}" fill="${fill}"${mono ? ' class="m"' : ''}${anchor ? ` text-anchor="${anchor}"` : ''}${spacing ? ` letter-spacing="${spacing}"` : ''}>${esc(s)}</text>`;
const para = (x, y, s, max, size, lh, fill) => wrap(s, size, max).map((l, i) => text(x, y + i * lh, l, { size, fill })).join('');
const rect = (x, y, w, h, rx, fill, stroke) => `<rect x="${r(x + 0.5)}" y="${r(y + 0.5)}" width="${r(w - 1)}" height="${r(h - 1)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}"` : ''}/>`;
const icon = (name, x, y, size, color) => `<g transform="translate(${r(x)} ${r(y)}) scale(${size / 24})" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</g>`;
const chipWidth = (s, size) => measure(s, size, 600) + size * 1.7;
const chip = (t, x, y, s, size = 12.5, h = 26) => {
  const w = chipWidth(s, size);
  return rect(x, y, w, h, 7, t.chip, t.line) + text(x + w / 2, y + h / 2 + size * 0.36, s, { size, weight: 500, fill: t.text, anchor: 'middle' });
};
const chips = (t, x, y, list, size, h, gap = 8) => list.map((s) => { const out = chip(t, x, y, s, size, h); x += chipWidth(s, size) + gap; return out; }).join('');

const svg = (w, h, label, body, defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
<style>text{font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif}.m{font-family:'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.flow{stroke-dasharray:14 186;animation:flow 3.2s linear infinite}@keyframes flow{from{stroke-dashoffset:200}to{stroke-dashoffset:0}}@media (prefers-reduced-motion:reduce){.flow{animation:none;opacity:0}}</style>
<defs>${defs}</defs>
${body}
</svg>
`;

const backdrop = (t, w, h) => ({
  defs: `<radialGradient id="g1"><stop offset="0" stop-color="${t.indigo}" stop-opacity="${t.glow}"/><stop offset="1" stop-color="${t.indigo}" stop-opacity="0"/></radialGradient>
<radialGradient id="g2"><stop offset="0" stop-color="${t.cyan}" stop-opacity="${t.glow * 0.7}"/><stop offset="1" stop-color="${t.cyan}" stop-opacity="0"/></radialGradient>
<linearGradient id="accent" x1="0" x2="1"><stop offset="0" stop-color="${t.indigo}"/><stop offset="1" stop-color="${t.cyan}"/></linearGradient>
<pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="${t.faint}" fill-opacity=".28"/></pattern>
<clipPath id="clip"><rect width="${w}" height="${h}" rx="16"/></clipPath>`,
  body: `${rect(0, 0, w, h, 16, t.bg)}<g clip-path="url(#clip)"><rect width="${w}" height="${h}" fill="url(#grid)"/><circle cx="${w - 120}" cy="40" r="300" fill="url(#g1)"/><circle cx="60" cy="${h}" r="260" fill="url(#g2)"/></g>${rect(0, 0, w, h, 16, 'none', t.line)}`,
});

// ---------- Panels ----------

function diagram(t, ox, oy) {
  const nodes = [[104, 0, 'agent', t.violet], [104, 70, 'gateway', t.indigo], [0, 140, 'service', t.cyan], [104, 140, 'queue', t.cyan], [208, 140, 'cache', t.cyan], [104, 210, 'workers', t.green]];
  const nw = 86, nh = 32;
  const edges = [[0, 1], [1, 2], [1, 3], [1, 4], [3, 5]];
  const lines = edges.map(([a, b], i) => {
    const x1 = nodes[a][0] + nw / 2, y1 = nodes[a][1] + nh, x2 = nodes[b][0] + nw / 2, y2 = nodes[b][1], my = (y1 + y2) / 2;
    const d = `M${x1} ${y1}C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
    return `<path d="${d}" fill="none" stroke="${t.faint}" stroke-opacity=".45" stroke-width="1.5"/><path class="flow" pathLength="200" d="${d}" fill="none" stroke="${nodes[b][3]}" stroke-width="2.5" stroke-linecap="round" style="animation-delay:-${i * 0.6}s"/>`;
  });
  const boxes = nodes.map(([x, y, label, c]) => `${rect(x, y, nw, nh, 8, t.panel, t.line)}<circle cx="${x + 13}" cy="${y + nh / 2}" r="3.5" fill="${c}"/>${text(x + 23, y + 20, label, { size: 11.5, fill: t.text, mono: true })}`);
  return `<g transform="translate(${ox} ${oy})">${lines.join('')}${boxes.join('')}</g>`;
}

const heroAlt = `Himanshu Shrivastava, Senior Software Engineer. ${hero.title.join(' ')} ${hero.subtitle.join(' ')} ${hero.metrics.map((m) => m.join(' ')).join(', ')}.`;

function heroPanel(t) {
  const h = 420, top = 312;
  const bg = backdrop(t, W, h);
  const cols = [0, 215, 400, 595];
  const metrics = hero.metrics.map(([v, l], i) => {
    const x = cols[i];
    return (i ? `<path d="M${x} ${top + 26}v56" stroke="${t.line}"/>` : '') + text(x + 40, top + 54, v, { size: 28, weight: 700, fill: t.text, spacing: -0.8 }) + text(x + 40, top + 80, l, { size: 13, fill: t.muted });
  });
  return svg(W, h, heroAlt, `${bg.body}
<g clip-path="url(#clip)"><rect y="${top}" width="${W}" height="${h - top}" fill="${t.panel}"/><path d="M0 ${top}h${W}" stroke="${t.line}"/></g>${rect(0, 0, W, h, 16, 'none', t.line)}
${text(40, 66, hero.eyebrow, { size: 12.5, weight: 600, fill: t.indigo, mono: true, spacing: 1.4 })}
${text(38, 124, hero.title[0], { size: 38, weight: 700, fill: t.text, spacing: -1.4 })}
${text(38, 172, hero.title[1], { size: 38, weight: 700, fill: 'url(#accent)', spacing: -1.4 })}
${hero.subtitle.map((l, i) => text(40, 222 + i * 26, l, { size: 17, fill: t.muted })).join('')}
${diagram(t, 510, 36)}${metrics.join('')}`, bg.defs);
}

const buttonWidth = (l) => Math.ceil(measure(l.label, 14, 600) + 64);
function button(t, l) {
  const w = buttonWidth(l), fg = l.primary ? '#ffffff' : t.text;
  return svg(w, 40, l.label, rect(0, 0, w, 40, 10, l.primary ? t.solid : t.panel, l.primary ? t.solid : t.line) + icon(l.icon, 16, 12, 16, l.primary ? fg : t.indigo) + text(41, 25, l.label, { size: 14, weight: 600, fill: fg }));
}

const focusAlt = focus.map((f) => `${f.title}: ${f.body}`).join(' ');
function focusPanel(t) {
  const gap = 14, cw = (W - gap) / 2, ch = 196;
  const cards = focus.map((f, i) => {
    const x = (i % 2) * (cw + gap), y = Math.floor(i / 2) * (ch + gap), c = t[f.tone];
    return rect(x, y, cw, ch, 14, t.panel, t.line) +
      `<rect x="${x + 24}" y="${y + 24}" width="40" height="40" rx="10" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-opacity=".3"/>` + icon(f.icon, x + 34, y + 34, 20, c) +
      text(x + 78, y + 50, f.title, { size: 18, weight: 600, fill: t.text, spacing: -0.3 }) +
      para(x + 24, y + 96, f.body, cw - 70, 14.5, 22, t.muted) +
      chips(t, x + 24, y + ch - 50, f.tags, 12.5, 26);
  });
  return svg(W, ch * 2 + gap, focusAlt, cards.join('\n'));
}

const projectAlt = (p) => `${p.title}. ${p.body} ${p.result}. Built with ${p.stack}.`;
function projectCard(t, p) {
  const w = 413, h = 212, c = t[p.tone];
  const defs = `<radialGradient id="g"><stop offset="0" stop-color="${c}" stop-opacity="${t.glow * 0.7}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><clipPath id="clip"><rect width="${w}" height="${h}" rx="14"/></clipPath>`;
  const rw = measure(p.result, 13, 600) + 36;
  return svg(w, h, projectAlt(p), `${rect(0, 0, w, h, 14, t.panel)}<circle cx="${w}" cy="0" r="170" fill="url(#g)" clip-path="url(#clip)"/>${rect(0, 0, w, h, 14, 'none', t.line)}
${text(24, 40, p.kind, { size: 11.5, weight: 600, fill: c, mono: true, spacing: 1.2 })}${icon('arrow', w - 42, 26, 18, t.faint)}
${text(24, 74, p.title, { size: 20, weight: 700, fill: t.text, spacing: -0.4 })}
${para(24, 102, p.body, w - 70, 14.5, 22, t.muted)}
<rect x="24" y="${h - 54}" width="${r(rw)}" height="30" rx="15" fill="${c}" fill-opacity=".12"/><circle cx="38" cy="${h - 39}" r="3.5" fill="${c}"/>${text(49, h - 34.5, p.result, { size: 13, weight: 600, fill: c })}
${text(w - 24, h - 34.5, p.stack, { size: 12, fill: t.faint, anchor: 'end' })}`, defs);
}

const stackAlt = stack.map(([g, , list]) => `${g}: ${list.join(', ')}`).join('. ');
function stackPanel(t) {
  let y = 26, out = '';
  for (const [group, tone, list] of stack) {
    out += `<circle cx="32" cy="${y + 15}" r="4" fill="${t[tone]}"/>` + text(46, y + 20, group, { size: 14.5, weight: 600, fill: t.text });
    let x = 180;
    for (const s of list) {
      const w = chipWidth(s, 13);
      if (x + w > W - 24) { x = 180; y += 38; }
      out += chip(t, x, y, s, 13, 30);
      x += w + 8;
    }
    y += 50;
  }
  const h = y + 6;
  return svg(W, h, stackAlt, rect(0, 0, W, h, 14, t.panel, t.line) + out);
}

function noteCard(t, n) {
  const w = 413, h = 116;
  return svg(w, h, `${n.topic}: ${n.title}`, rect(0, 0, w, h, 14, t.panel, t.line) + `<rect x="24" y="24" width="3" height="68" rx="1.5" fill="${t[n.tone]}"/>` +
    text(42, 38, n.topic, { size: 11.5, weight: 600, fill: t[n.tone], mono: true, spacing: 1.2 }) + icon('arrow', w - 40, 24, 16, t.faint) +
    wrap(n.title, 17.5, w - 90).map((l, i) => text(42, 66 + i * 23, l, { size: 16, weight: 600, fill: t.text })).join(''));
}

const footerAlt = `${footer.title} ${footer.body} Email Himanshu.`;
function footerPanel(t) {
  const h = 128, bg = backdrop(t, W, h);
  return svg(W, h, footerAlt, `${bg.body}${text(36, 58, footer.title, { size: 24, weight: 700, fill: t.text, spacing: -0.6 })}${text(36, 88, footer.body, { size: 14.5, fill: t.muted })}
${rect(W - 176, 42, 140, 44, 10, t.solid)}${icon('mail', W - 156, 56, 16, '#fff')}${text(W - 130, 69, 'Say hello', { size: 14.5, weight: 600, fill: '#fff' })}`, bg.defs);
}

// ---------- Output ----------

const panels = { hero: heroPanel, focus: focusPanel, stack: stackPanel, contact: footerPanel };
for (const l of links) panels[`link-${l.id}`] = (t) => button(t, l);
for (const n of writing) panels[`note-${n.id}`] = (t) => noteCard(t, n);
for (const p of projects) panels[`project-${p.id}`] = (t) => projectCard(t, p);

mkdirSync(join(root, 'assets'), { recursive: true });
for (const [name, draw] of Object.entries(panels))
  for (const [mode, t] of Object.entries(themes)) writeFileSync(join(root, 'assets', `${name}-${mode}.svg`), draw(t));

const img = (name, alt, width, href) => {
  const pic = `<picture><source media="(prefers-color-scheme: dark)" srcset="assets/${name}-dark.svg"><img src="assets/${name}-light.svg" alt="${esc(alt)}" width="${width}"></picture>`;
  return href ? `<a href="${href}">${pic}</a>` : pic;
};

const readme = `<!-- Generated by scripts/build-profile.mjs. Edit that file and rerun it. -->

<p align="center">
${img('hero', heroAlt, '100%')}
</p>

<p align="center">
${links.map((l) => img(`link-${l.id}`, l.label, buttonWidth(l), l.href)).join('&nbsp;\n')}
</p>

${intro}

### What I build

${img('focus', focusAlt, '100%')}

### Selected systems

<p align="center">
${projects.map((p) => img(`project-${p.id}`, projectAlt(p), '49%', p.href)).join('\n')}
</p>

### Toolbox

${img('stack', stackAlt, '100%')}

### Engineering notes

<p align="center">
${writing.map((n) => img(`note-${n.id}`, `${n.topic}: ${n.title}`, '49%', `${site}/blog/${n.slug}/`)).join('\n')}
</p>

<p align="center"><a href="${site}/blog/">Browse all articles →</a></p>

${img('contact', footerAlt, '100%', email)}
`;
writeFileSync(join(root, 'README.md'), readme);
