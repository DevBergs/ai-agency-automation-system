'use strict';
/**
 * activation_engine.js — Determines which agents to activate
 * Input:  normalized blueprint + agents registry
 * Output: activation_map { slug, phases[], agents[], auto_added{} }
 *
 * RULE: Agents CANNOT activate themselves.
 *       Only activation_engine reads registry and makes decisions.
 */

const fs   = require('fs');
const path = require('path');
const { analyze } = require('./analysis');

const REGISTRY_PATH = path.join(__dirname, '../registry/agents.json');

function buildActivationMap(blueprint) {
  const flags    = analyze(blueprint);
  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));

  // ── Filter agents by trigger conditions ───────────────────────────────────
  const active = registry.agents.filter(agent => {
    const t = agent.triggers;
    if (t.always)            return true;
    if (t.ecommerce)         return flags.requires_ecommerce;
    if (t.email_marketing)   return flags.requires_email;
    if (t.existing_systems)  return flags.requires_integration;
    if (t.saas)              return flags.requires_saas;
    if (t.mobile)            return flags.requires_mobile;
    return false;
  });

  // ── Sort by phase number F1 → F10 ─────────────────────────────────────────
  active.sort((a, b) => {
    const na = parseInt(a.phase.replace('F', ''), 10);
    const nb = parseInt(b.phase.replace('F', ''), 10);
    return na - nb;
  });

  // ── Build auto_added map (non-always agents only) ─────────────────────────
  const auto_added = {};
  active.filter(a => !a.triggers.always).forEach(a => {
    auto_added[a.phase] = a.trigger_reason;
  });

  return {
    slug:       blueprint.PROJECT_META?.slug   || 'unknown',
    project:    blueprint.PROJECT_META?.name   || 'unknown',
    generated:  new Date().toISOString(),
    flags,
    phases:     active.map(a => a.phase),
    auto_added,
    agents:     active.map(a => ({
      id:          a.id,
      phase:       a.phase,
      name:        a.name,
      prompt_file: a.prompt_file,
      inputs:      a.inputs,
      outputs:     a.outputs,
    })),
  };
}

module.exports = { buildActivationMap };
