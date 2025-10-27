import type { DDSSummary, Plots, SupplyChain } from "../api/dashboard";
import { num2, setText } from "../dom/utils";

export function renderSummaryCards(
    plots: Plots,
    supply_chain: SupplyChain,
    dds_sum: DDSSummary
): void {
    setText('[data-testid="text-total-plots"]', plots.polygon);
    setText('[data-testid="text-compliant-plots"]', plots.compliant);
    setText('[data-testid="text-high-risk-plots"]', plots.highRisk);
    setText('[data-testid="text-medium-risk-plots"]', plots.mediumRisk);
    setText('[data-testid="text-deforested-plots"]', plots.deforested);
    setText('[data-testid="text-total-area"]', `${num2(plots.totalArea)} ha`);
    setText('[data-testid="text-low-risk-area"]', num2(plots.totalLowRisk));
    setText('[data-testid="text-no-permit"]', plots.noPermit)

    setText('[data-testid="text-total-suppliers"]', supply_chain.totalSuppliers)
    setText('[data-testid="text-chain-links"]', supply_chain.totalChained)
    setText('[data-testid="text-total-shipments"]', supply_chain.totalShipments)
    setText('[data-testid="text-verified-suppliers"]', supply_chain.okSuppliers)

    setText('[data-testid="text-total-reports"]', dds_sum.totalReports)
    setText('[data-testid="text-draft-reports"]', dds_sum.draft)
    setText('[data-testid="text-generated-reports"]', dds_sum.generated)
    setText('[data-testid="text-downloaded-reports"]', dds_sum.downloaded)
    setText('[data-testid="text-submitted-reports"]', dds_sum.submitted)

    
}

