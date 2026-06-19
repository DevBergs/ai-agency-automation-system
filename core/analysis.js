'use strict';
/**
 * analysis.js — Blueprint capability analyzer
 * Input:  normalized blueprint
 * Output: capability_flags object used by activation_engine
 */

function analyze(blueprint) {
  return {
    requires_ecommerce:   blueprint.ECOMMERCE_CONFIG?._active === true,
    requires_email:       blueprint.email_marketing === true,
    requires_integration: blueprint.requires_integration === true,
    requires_saas:        blueprint.PROJECT_TYPE === 'saas_platforma',
    requires_mobile:      blueprint.PROJECT_TYPE === 'mobile_app',
    locale:               blueprint.PROJECT_META?.locale || 'lv',
    project_type:         blueprint.PROJECT_TYPE || 'unknown',
    budget_tier:          blueprint.TECH_REQUIREMENTS?.budget || 'videjs',
    has_ecommerce_catalog:Boolean(blueprint.ECOMMERCE_CONFIG?.catalog?.product_count),
    has_vehicle_filter:   blueprint.ECOMMERCE_CONFIG?.catalog?.vehicle_filter === true,
    has_booking:          blueprint.ECOMMERCE_CONFIG?.features?.service_booking === true,
    pages_needed:         blueprint.PROJECT_SCOPE?.pages_needed || 1,
  };
}

module.exports = { analyze };
