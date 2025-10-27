import type { ComplianceCounts, Linkage, TierCounts } from "../api/dashboard";
import { setBarAfterCount, setText } from "../dom/utils";

export function renderTierCards(
    tiers: TierCounts = { tier1: 0, tier2: 0, tier3: 0 },
    compliance: ComplianceCounts = { tier1: 0, tier2: 0, tier3: 0 },
    linkage: Linkage = { linked: 0, unlinked: 0, totalLinks: 0 }
): void {
    const totalSuppliers = Math.max(1, tiers.tier1 + tiers.tier2 + tiers.tier3)

    setText('[data-testid="text-tier1-count"]', tiers.tier1);
    setText('[data-testid="text-tier2-count"]', tiers.tier2);
    setText('[data-testid="text-tier3-count"]', tiers.tier3);
    setBarAfterCount('[data-testid="text-tier1-count"]', (tiers.tier1 / totalSuppliers) * 100);
    setBarAfterCount('[data-testid="text-tier2-count"]', (tiers.tier2 / totalSuppliers) * 100);
    setBarAfterCount('[data-testid="text-tier3-count"]', (tiers.tier3 / totalSuppliers) * 100);

    setText('[data-testid="text-tier1-compliant"]', `${compliance.tier1} / ${tiers.tier1}`);
    setText('[data-testid="text-tier2-compliant"]', `${compliance.tier2} / ${tiers.tier2}`);
    setText('[data-testid="text-tier3-compliant"]', `${compliance.tier3} / ${tiers.tier3}`);
    setBarAfterCount('[data-testid="text-tier1-compliant"]', tiers.tier1 ? (compliance.tier1 / tiers.tier1) * 100 : 0);
    setBarAfterCount('[data-testid="text-tier2-compliant"]', tiers.tier2 ? (compliance.tier2 / tiers.tier2) * 100 : 0);
    setBarAfterCount('[data-testid="text-tier3-compliant"]', tiers.tier3 ? (compliance.tier3 / tiers.tier3) * 100 : 0);
    const totalDen = Math.max(1, tiers.tier1 + tiers.tier2 + tiers.tier3);
    const totalNum = compliance.tier1 + compliance.tier2 + compliance.tier3;
    setText('[data-testid="text-overall-compliance"]', `${((totalNum / totalDen) * 100).toFixed(1)} %`);

    setText('[data-testid="text-linked-suppliers"]', linkage.linked);
    setText('[data-testid="text-unliked-suppliers"]', linkage.unlinked); // keeping your current testid
    setText('[data-testid="text-total-links"]', linkage.totalLinks);
    const supTotal = Math.max(1, linkage.linked + linkage.unlinked);
    const completion = (linkage.linked / supTotal) * 100;
    setText('[data-testid="text-linkage-rate"]', `${completion.toFixed(1)} %`);
    setBarAfterCount('[data-testid="text-linked-suppliers"]', completion);
    setBarAfterCount('[data-testid="text-unliked-suppliers"]', (linkage.unlinked / supTotal) * 100);
    setBarAfterCount('[data-testid="text-total-links"]', 100);
}