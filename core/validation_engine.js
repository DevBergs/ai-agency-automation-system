'use strict';
/**
 * validation_engine.js — Phase output quality gate
 * Input:  score (number), phase_id (string)
 * Output: gate decision + criteria reference
 *
 * Actual scoring is performed by .claude/agents/QUALITY.md
 * This module enforces the gate logic and provides criteria reference.
 */

const QUALITY_CRITERIA = {
  F1:  ['Positioning Sharpness', 'Customer Insight Depth', 'Offer Clarity', 'Competitive Moat', 'Risk Reversal Logic'],
  F2:  ['Information Architecture', 'Funnel Clarity', 'Mental Model Alignment', 'CTA Hierarchy', 'Mobile-First Structure'],
  F3:  ['VoC Mirror', 'Hero Message Clarity', 'PAS Execution', 'Objection Coverage', 'CTA Specificity'],
  F4:  ['Core Web Vitals Readiness', 'SEO Structure', 'Platform Fit', 'Security Baseline', 'Scalability Logic'],
  F5:  ['Visual Hierarchy', 'Conversion Design', 'Typography Readability', 'WCAG AA', 'Mobile Quality'],
  F6:  ['Checkout Conversion', 'Trust Signals', 'Product Discovery', 'Payment Coverage', 'Mobile Commerce'],
  F7:  ['Sequence Logic', 'GDPR Compliance', 'Deliverability', 'Segmentation', 'Automation Triggers'],
  F8:  ['API Security', 'Error Handling', 'Data Flow', 'Webhook Design', 'Monitoring'],
  F9:  ['Onboarding Flow', 'Pricing Clarity', 'Feature Gating', 'Churn Prevention', 'Upgrade Path'],
  F10: ['Onboarding UX', 'Core Loop Clarity', 'Navigation Depth', 'Notification Strategy', 'Offline Handling'],
};

const THRESHOLDS = { PASS: 8, WARN: 6, FAIL: 0 };

function gate(score) {
  if (score >= THRESHOLDS.PASS) return 'PASS';
  if (score >= THRESHOLDS.WARN) return 'WARN';
  return 'FAIL';
}

function getValidation(phase_id, score) {
  const criteria = QUALITY_CRITERIA[phase_id] || [];
  const decision = gate(score);
  return {
    phase:    phase_id,
    score,
    decision,
    criteria,
    message:
      decision === 'PASS' ? `✓ ${phase_id} iziet quality gate (${score}/10)` :
      decision === 'WARN' ? `⚠ ${phase_id} brīdinājums — direktors jāinformē (${score}/10)` :
                            `✗ ${phase_id} BLOĶĒTS — nepieciešama korekcija (${score}/10)`,
    blocks_progression: decision === 'FAIL',
  };
}

module.exports = { getValidation, QUALITY_CRITERIA, THRESHOLDS, gate };
