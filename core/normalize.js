'use strict';
/**
 * normalize.js — Blueprint normalizer
 * Input:  raw blueprint.json (from web form or /EXTRACT)
 * Output: normalized blueprint — defaults filled, types coerced, flags set
 */

function normalize(blueprint) {
  const out = JSON.parse(JSON.stringify(blueprint)); // deep clone

  out._version      = '4.0.0';
  out._normalized_at = new Date().toISOString();

  // ── Project meta defaults ──────────────────────────────────────────────────
  out.PROJECT_META = out.PROJECT_META || {};
  out.PROJECT_META.locale = out.PROJECT_META.locale || 'lv';

  // ── Ecommerce active flag ─────────────────────────────────────────────────
  out.ECOMMERCE_CONFIG = out.ECOMMERCE_CONFIG || {};
  out.ECOMMERCE_CONFIG._active =
    ['fizisks_produkts', 'fizisks_produkts_un_pakalpojums'].includes(out.PROJECT_TYPE);

  // ── Email marketing flag ──────────────────────────────────────────────────
  const emailPlatform = out.EMAIL_CONFIG?.platform;
  out.email_marketing =
    Boolean(out.email_marketing) ||
    (emailPlatform && emailPlatform !== 'nav' && emailPlatform !== '');

  // ── Integration flag ──────────────────────────────────────────────────────
  out.requires_integration =
    Boolean(out.TECH_REQUIREMENTS?.existing_systems?.trim());

  // ── Phase plan defaults ───────────────────────────────────────────────────
  out.PHASE_PLAN = out.PHASE_PLAN || {};
  out.PHASE_PLAN.phases       = out.PHASE_PLAN.phases       || [];
  out.PHASE_PLAN.auto_added   = out.PHASE_PLAN.auto_added   || {};
  out.PHASE_PLAN.custom       = out.PHASE_PLAN.custom       || [];
  out.PHASE_PLAN.current_phase = out.PHASE_PLAN.current_phase ?? null;
  out.PHASE_PLAN.completed    = out.PHASE_PLAN.completed    || [];

  // ── Phase resources defaults ──────────────────────────────────────────────
  out.PHASE_RESOURCES = out.PHASE_RESOURCES || {};
  ['GLOBAL','F1','F2','F3','F4','F5'].forEach(k => {
    out.PHASE_RESOURCES[k] = out.PHASE_RESOURCES[k] || {};
    out.PHASE_RESOURCES[k].resources          = out.PHASE_RESOURCES[k].resources          || [];
    out.PHASE_RESOURCES[k].extra_requirements = out.PHASE_RESOURCES[k].extra_requirements || '';
  });

  return out;
}

module.exports = { normalize };
