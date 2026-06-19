'use strict';
/**
 * orchestrator.js — Main execution controller
 *
 * Usage (CLI):
 *   node core/orchestrator.js [slug]
 *
 * Usage (module):
 *   const { orchestrate } = require('./core/orchestrator');
 *   const map = orchestrate('auto-riepu-serviss');
 *
 * Flow:
 *   blueprint.json → normalize → analyze → activation_map.json → update PHASE_PLAN
 */

const fs   = require('fs');
const path = require('path');
const os   = require('os');

const { normalize }         = require('./normalize');
const { buildActivationMap } = require('./activation_engine');

const WEB_ROOT = path.join(os.homedir(), 'Documents', 'Web');

function orchestrate(slug) {
  if (!slug) throw new Error('slug required');

  const projectPath   = path.join(WEB_ROOT, slug);
  const blueprintPath = path.join(projectPath, 'blueprint.json');

  if (!fs.existsSync(blueprintPath)) {
    throw new Error(`blueprint.json not found at: ${blueprintPath}`);
  }

  // 1. Load + normalize
  const raw       = JSON.parse(fs.readFileSync(blueprintPath, 'utf8'));
  const blueprint = normalize(raw);

  // 2. Build activation map
  const activation = buildActivationMap(blueprint);

  // 3. Write activation_map.json to project folder
  const mapPath = path.join(projectPath, 'activation_map.json');
  fs.writeFileSync(mapPath, JSON.stringify(activation, null, 2));

  // 4. Update blueprint PHASE_PLAN + write back
  blueprint.PHASE_PLAN.phases     = activation.phases;
  blueprint.PHASE_PLAN.auto_added = activation.auto_added;
  if (!blueprint.PHASE_PLAN.current_phase) {
    blueprint.PHASE_PLAN.current_phase = activation.phases[0] || null;
  }
  fs.writeFileSync(blueprintPath, JSON.stringify(blueprint, null, 2));

  return activation;
}

module.exports = { orchestrate };

// ── CLI ───────────────────────────────────────────────────────────────────────
if (require.main === module) {
  const slug = process.argv[2];
  if (!slug) {
    console.error('Usage: node core/orchestrator.js [slug]');
    process.exit(1);
  }
  try {
    const result = orchestrate(slug);
    console.log(`\n✓ ORCHESTRATOR — ${result.project}`);
    console.log(`  Phases: ${result.phases.join(' → ')}`);
    if (Object.keys(result.auto_added).length) {
      console.log('  Auto-added:');
      Object.entries(result.auto_added).forEach(([k,v]) => console.log(`    ${k} ← ${v}`));
    }
    console.log(`  activation_map.json → written\n`);
  } catch (e) {
    console.error('ERROR:', e.message);
    process.exit(1);
  }
}
