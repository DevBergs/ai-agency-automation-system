/**
 * AIOS — Blueprint Engine Server
 * Pure Node.js — no npm dependencies required
 * Run: node server.js
 */

const http = require('http');
const fs   = require('fs');
const fsp  = fs.promises;
const path = require('path');
const os   = require('os');
const { exec } = require('child_process');
const { calcPrice, buildProposal, calcFinal } = require('../pricing/auto_price');

const PORT    = 3000;
const STATIC  = path.join(__dirname, '..');  // serve from AI_OS root

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.ico':  'image/x-icon',
  '.svg':  'image/svg+xml',
  '.png':  'image/png',
  '.woff2':'font/woff2',
};

// ─── Static file server ───────────────────────────────────────────────────────
async function serveStatic(res, urlPath) {
  const filePath = path.join(STATIC, urlPath === '/app/' || urlPath === '/app' ? 'app/anketa.html' : urlPath);
  try {
    const data = await fsp.readFile(filePath);
    const ext  = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'text/plain' });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
  }
}

// ─── Read request body ────────────────────────────────────────────────────────
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try { resolve(JSON.parse(body)); }
      catch (e) { reject(new Error('Invalid JSON')); }
    });
    req.on('error', reject);
  });
}

// ─── JSON response helper ─────────────────────────────────────────────────────
function json(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  });
  res.end(JSON.stringify(data));
}

// ─── POST /api/extract ────────────────────────────────────────────────────────
async function handleExtract(req, res) {
  try {
    const blueprint  = await readBody(req);
    const slug       = blueprint?.PROJECT_META?.slug;
    if (!slug) throw new Error('Project slug is missing');

    const folderPath = path.join(os.homedir(), 'Documents', 'Web', slug);
    await fsp.mkdir(folderPath, { recursive: true });

    const filePath = path.join(folderPath, 'blueprint.json');

    // Auto-price: aprēķina PRICING_RESULT un saglabā blueprint.json
    const pricing = calcPrice(blueprint);
    blueprint.PRICING_RESULT = pricing;
    await fsp.writeFile(filePath, JSON.stringify(blueprint, null, 2), 'utf8');

    // Auto-proposal: ģenerē [slug]-proposal.json
    const proposal      = buildProposal(blueprint, pricing);
    const proposalPath  = path.join(folderPath, `${slug}-proposal.json`);
    await fsp.writeFile(proposalPath, JSON.stringify(proposal, null, 2), 'utf8');

    const pdfPath = proposalPath.replace('.json', '.pdf');
    json(res, 200, { success: true, folderPath, filePath, proposalPath, pdfPath, slug, total: pricing.total, tier: pricing.tier });
  } catch (err) {
    json(res, 500, { success: false, error: err.message });
  }
}

// ─── POST /api/open-folder ────────────────────────────────────────────────────
async function handleOpenFolder(req, res) {
  try {
    const { folderPath } = await readBody(req);
    exec(`open "${folderPath}"`);
    json(res, 200, { success: true });
  } catch (err) {
    json(res, 500, { success: false, error: err.message });
  }
}

// ─── POST /api/generate-pdf ───────────────────────────────────────────────────
async function handleGeneratePdf(req, res) {
  try {
    const { proposalPath } = await readBody(req);
    if (!proposalPath) throw new Error('proposalPath is required');

    const scriptPath = path.join(__dirname, '..', 'pricing', 'generate_pdf.js');
    await new Promise((resolve, reject) => {
      exec(`node "${scriptPath}" "${proposalPath}"`, (err) => err ? reject(err) : resolve());
    });

    const pdfPath = proposalPath.replace('.json', '.pdf');
    json(res, 200, { success: true, pdfPath });
  } catch (err) {
    json(res, 500, { success: false, error: err.message });
  }
}

// ─── POST /api/open-file ──────────────────────────────────────────────────────
async function handleOpenFile(req, res) {
  try {
    const { filePath } = await readBody(req);
    exec(`open "${filePath}"`);
    json(res, 200, { success: true });
  } catch (err) {
    json(res, 500, { success: false, error: err.message });
  }
}

// ─── POST /api/finalize ───────────────────────────────────────────────────────
async function handleFinalize(req, res) {
  try {
    const { folderPath } = await readBody(req);
    if (!folderPath) throw new Error('folderPath is required');

    const blueprintPath = path.join(folderPath, 'blueprint.json');
    const blueprintRaw  = await fsp.readFile(blueprintPath, 'utf8');
    const blueprint     = JSON.parse(blueprintRaw);

    const slug = blueprint?.PROJECT_META?.slug;
    if (!slug) throw new Error('Project slug is missing in blueprint.json');

    const finalPricing = calcFinal(blueprint);
    blueprint.PRICING_RESULT_FINAL = finalPricing;
    await fsp.writeFile(blueprintPath, JSON.stringify(blueprint, null, 2), 'utf8');

    const proposal         = buildProposal(blueprint, finalPricing);
    const proposalFinalPath = path.join(folderPath, `${slug}-proposal-final.json`);
    await fsp.writeFile(proposalFinalPath, JSON.stringify(proposal, null, 2), 'utf8');

    const pdfFinalPath = proposalFinalPath.replace('.json', '.pdf');

    // PDF ģenerēšana fonā
    const scriptPath = path.join(__dirname, '..', 'pricing', 'generate_pdf.js');
    exec(`node "${scriptPath}" "${proposalFinalPath}"`);

    json(res, 200, {
      success: true,
      proposalFinalPath,
      pdfFinalPath,
      total: finalPricing.total,
      delta: finalPricing.delta,
    });
  } catch (err) {
    json(res, 500, { success: false, error: err.message });
  }
}

// ─── POST /api/upload ─────────────────────────────────────────────────────────
async function handleUpload(req, res) {
  try {
    const { fileName, data } = await readBody(req);
    if (!fileName || !data) throw new Error('fileName and data are required');

    const base64 = data.replace(/^data:[^;]+;base64,/, '');
    const buf    = Buffer.from(base64, 'base64');
    if (buf.length > 5 * 1024 * 1024) throw new Error('Fails pārsniedz 5 MB limits');

    const uploadDir = path.join(os.homedir(), 'Documents', 'Web', '.uploads');
    await fsp.mkdir(uploadDir, { recursive: true });

    const safe     = `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const tempPath = path.join(uploadDir, safe);
    await fsp.writeFile(tempPath, buf);

    json(res, 200, { success: true, tempPath, fileName, safe });
  } catch (err) {
    json(res, 500, { success: false, error: err.message });
  }
}

// ─── POST /api/track ──────────────────────────────────────────────────────────
async function handleTrack(req, res) {
  try {
    const event = await readBody(req);
    const dir   = path.join(os.homedir(), 'Documents', 'Web', '.analytics');
    await fsp.mkdir(dir, { recursive: true });
    const fp = path.join(dir, 'events.json');

    let events = [];
    try { events = JSON.parse(await fsp.readFile(fp, 'utf8')); } catch { events = []; }
    events.push(event);
    if (events.length > 20000) events = events.slice(-20000); // keep last 20k
    await fsp.writeFile(fp, JSON.stringify(events), 'utf8');

    json(res, 200, { ok: true });
  } catch (err) {
    json(res, 200, { ok: false }); // always 200 — tracking must not break the app
  }
}

// ─── GET /api/admin/analytics ─────────────────────────────────────────────────
async function handleAdminAnalytics(req, res) {
  try {
    const fp = path.join(os.homedir(), 'Documents', 'Web', '.analytics', 'events.json');
    let events = [];
    try { events = JSON.parse(await fsp.readFile(fp, 'utf8')); } catch { events = []; }

    // Helper: count unique sessions for filter fn
    function uniq(filterFn) {
      return new Set(events.filter(filterFn).map(e => e.sid)).size;
    }

    // ── Guide funnel ──
    const gBase   = uniq(e => e.page === 'guide.html' && e.type === 'page_view');
    const guideSections = ['s0','sA','sB','sC','sD','sE','sEC','sLG'];
    const guide_funnel = guideSections.map(sec => ({
      id:    sec,
      label: { s0:'Identitāte', sA:'Tips', sB:'Vibe', sC:'Animācijas', sD:'Saturs', sE:'Extras', sEC:'E-veikals', sLG:'Loģistika' }[sec] || sec,
      sessions: uniq(e => e.page === 'guide.html' && e.type === 'section_view' && e.section === sec),
    }));
    const guide_cta = uniq(e => e.page === 'guide.html' && e.type === 'cta_click');

    // ── Anketa funnel ──
    const aBase   = uniq(e => e.page === 'anketa.html' && e.type === 'page_view');
    const anketaSteps = ['0','A','B','C','D','E','EC','LG','review'];
    const anketa_funnel = anketaSteps.map(step => ({
      id:    step,
      label: { '0':'Identitāte', A:'Tips', B:'Vibe', C:'Animācijas', D:'Saturs', E:'Extras', EC:'E-veikals', LG:'Loģistika', review:'Pārskats' }[step] || step,
      sessions: uniq(e => e.page === 'anketa.html' && e.type === 'step_view' && String(e.step) === step),
    }));
    const anketa_submit = uniq(e => e.page === 'anketa.html' && e.type === 'form_submit');

    // ── Overall stats ──
    const totalSessions  = uniq(() => true);
    const last7days      = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const sessionsWeek   = uniq(e => new Date(e.ts).getTime() > last7days);
    const totalSubmits   = new Set(events.filter(e => e.type === 'form_submit').map(e => e.sid)).size;

    json(res, 200, {
      success: true,
      overview: { totalSessions, sessionsWeek, totalSubmits, totalEvents: events.length },
      guide:  { base: gBase, cta: guide_cta, funnel: guide_funnel },
      anketa: { base: aBase, submit: anketa_submit, funnel: anketa_funnel },
    });
  } catch (err) {
    json(res, 500, { success: false, error: err.message });
  }
}

// ─── GET /api/admin/projects ──────────────────────────────────────────────────
async function handleAdminProjects(req, res) {
  try {
    const webDir = path.join(os.homedir(), 'Documents', 'Web');
    let entries;
    try { entries = await fsp.readdir(webDir, { withFileTypes: true }); }
    catch { entries = []; }

    const projects = [];
    for (const e of entries) {
      if (!e.isDirectory() || e.name.startsWith('.')) continue;
      const bpPath = path.join(webDir, e.name, 'blueprint.json');
      try {
        const raw  = await fsp.readFile(bpPath, 'utf8');
        const bp   = JSON.parse(raw);
        const stat = await fsp.stat(bpPath);
        projects.push({
          slug:      e.name,
          client:    bp.PROJECT_META?.client || '',
          type:      bp.PROJECT_META?.type || [],
          date:      stat.mtime.toISOString(),
          total:     bp.PRICING_RESULT?.total || null,
          tier:      bp.PRICING_RESULT?.tier  || null,
          folderPath: path.join(webDir, e.name),
          bpPath,
          proposalPath: path.join(webDir, e.name, `${e.name}-proposal.json`),
          pdfPath:      path.join(webDir, e.name, `${e.name}-proposal.pdf`),
        });
      } catch { /* skip folders without blueprint */ }
    }
    projects.sort((a, b) => new Date(b.date) - new Date(a.date));
    json(res, 200, { success: true, projects });
  } catch (err) {
    json(res, 500, { success: false, error: err.message });
  }
}

// ─── GET /api/admin/uploads ───────────────────────────────────────────────────
async function handleAdminUploads(req, res) {
  try {
    const uploadDir = path.join(os.homedir(), 'Documents', 'Web', '.uploads');
    let files;
    try { files = await fsp.readdir(uploadDir, { withFileTypes: true }); }
    catch { files = []; }

    const uploads = [];
    for (const f of files) {
      if (!f.isFile()) continue;
      const fp   = path.join(uploadDir, f.name);
      const stat = await fsp.stat(fp);
      uploads.push({ name: f.name, size: stat.size, date: stat.mtime.toISOString(), filePath: fp });
    }
    uploads.sort((a, b) => new Date(b.date) - new Date(a.date));
    json(res, 200, { success: true, uploads });
  } catch (err) {
    json(res, 500, { success: false, error: err.message });
  }
}

// ─── POST /api/open-cursor ───────────────────────────────────────────────────
async function handleOpenCursor(req, res) {
  try {
    const { folderPath } = await readBody(req);
    exec(`cursor "${folderPath}" || code "${folderPath}"`);
    json(res, 200, { success: true });
  } catch (err) {
    json(res, 500, { success: false, error: err.message });
  }
}

// ─── Request router ───────────────────────────────────────────────────────────
const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') { res.writeHead(200); res.end(); return; }

  const url = req.url.split('?')[0];

  if (req.method === 'POST' && url === '/api/extract')       return handleExtract(req, res);
  if (req.method === 'POST' && url === '/api/generate-pdf')  return handleGeneratePdf(req, res);
  if (req.method === 'POST' && url === '/api/open-file')     return handleOpenFile(req, res);
  if (req.method === 'POST' && url === '/api/open-folder')   return handleOpenFolder(req, res);
  if (req.method === 'POST' && url === '/api/open-cursor')   return handleOpenCursor(req, res);
  if (req.method === 'POST' && url === '/api/finalize')      return handleFinalize(req, res);
  if (req.method === 'POST' && url === '/api/upload')        return handleUpload(req, res);
  if (req.method === 'POST' && url === '/api/track')               return handleTrack(req, res);
  if (req.method === 'GET'  && url === '/api/admin/projects')      return handleAdminProjects(req, res);
  if (req.method === 'GET'  && url === '/api/admin/uploads')       return handleAdminUploads(req, res);
  if (req.method === 'GET'  && url === '/api/admin/analytics')     return handleAdminAnalytics(req, res);

  if (req.method === 'GET') {
    // Redirect root → /app/ so relative paths in index.html resolve correctly
    if (url === '/') { res.writeHead(302, { Location: '/app/' }); res.end(); return; }
    return serveStatic(res, url);
  }

  res.writeHead(405); res.end('Method Not Allowed');
});

// ─── Start ────────────────────────────────────────────────────────────────────
server.listen(PORT, '127.0.0.1', () => {
  const line = '─'.repeat(44);
  console.log(`\n  ${line}`);
  console.log(`  AIOS  —  Blueprint Engine`);
  console.log(`  ${line}`);
  console.log(`  ✦  http://localhost:${PORT}`);
  console.log(`  ✦  Projects → ~/Documents/Web/`);
  console.log(`  ${line}\n`);
});
