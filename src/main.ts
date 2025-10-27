import './style.css';
import { fetchDashboard } from './api/dashboard';
import { renderTierCards } from './features/tierCards';
import { renderSummaryCards } from './features/summaryCards';
import { renderRiskChart } from './features/riskChart';
import { renderLegalChart } from './features/legalityChart';
import { renderComplianceTrend } from './features/complianceTrend';
import { renderSuplierTable } from './features/supplierTables';

async function boot(): Promise<void> {
  try {
    const { data } = await fetchDashboard();
    renderSummaryCards(data.summary.plots, data.summary.supplyChainSummary, data.summary.ddsSummary);
    renderTierCards(data.chainHealth.tiers, data.chainHealth.compliance, data.chainHealth.linkage);
  
    renderRiskChart({
      polygon: data.summary.plots.polygon,
      compliant: data.summary.plots.compliant,
      mediumRisk: data.summary.plots.mediumRisk,
      highRisk: data.summary.plots.highRisk,
    });
    renderLegalChart({
      polygon: data.summary.plots.polygon,
      compliant: data.summary.plots.compliant,
      mediumRisk: data.summary.plots.mediumRisk,
      highRisk: data.summary.plots.highRisk,
    });

    renderComplianceTrend(data.complianceTrend)

    renderSuplierTable(data.supplierTable)

  } catch (e) {
    console.error('Failed to load dashboard:', e);
  }
}

// HMR guard so the listener doesn't double-fire
declare global { interface Window { __booted?: boolean } }
if (!window.__booted) {
  document.addEventListener('DOMContentLoaded', boot);
  window.__booted = true;
}
