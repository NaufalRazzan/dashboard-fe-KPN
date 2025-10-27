export type Plots = {
    polygon: number;
    compliant: number;
    highRisk: number;
    mediumRisk: number;
    deforested: number;
    noPermit: number;
    totalArea: number;
    totalLowRisk: number;
}

export type SupplyChain = {
    totalSuppliers: number;
    totalChained: number;
    totalShipments: number;
    okSuppliers: number;
}

export type DDSSummary = {
    totalReports: number;
    draft: number;
    generated: number;
    downloaded: number;
    submitted: number;
}

export type TierCounts = {
    tier1: number;
    tier2: number;
    tier3: number;
}

export type ComplianceCounts = {
    tier1: number;
    tier2: number;
    tier3: number;
}

export type Linkage = {
    linked: number;
    unlinked: number;
    totalLinks: number;
}

export type ComplianceTrend = 
    | { labels: string[]; values: Array<number | string> }
    | { date: string; rate: number | string }[]
    
export type Supplier = {
    country: string;
    totalPlots: number;
    compliantPlots: number;
    area: number;
    complianceRate: number;
    riskStatus: string;
    legalityStatus: string;
}

export type DashboardResponse = {
    data: {
        summary: {
            plots: Plots,
            supplyChainSummary: SupplyChain,
            ddsSummary: DDSSummary
        },
        chainHealth: {
            tiers: TierCounts,
            compliance: ComplianceCounts,
            linkage: Linkage
        }
        complianceTrend: ComplianceTrend,
        supplierTable: Supplier[]
    }
}

export async function fetchDashboard(): Promise<DashboardResponse> {
    const res = await fetch('/api/dashboard')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    
    return res.json()
}