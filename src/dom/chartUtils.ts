
export const COLORS = {
    low: 'rgb(5, 150, 105)',  
    medium: 'rgb(217, 119, 6)',  
    high: 'rgb(220, 38, 38)',
}

export type PlotSummary = {
    polygon: number;
    compliant: number;
    mediumRisk: number;
    highRisk: number;
} 

export function $(sel: string): HTMLElement | null {
    return document.querySelector(sel)
}

export function percent(n:number, total: number): number {
    if(!total) return 0
    
    return (n / total) * 100
}

export function fmtPct(n: number): string {
  return `${n.toFixed(2)}%`;
}

export function buildLegend(low: number, med: number, high: number, total: number) {
    const legendRoot = $('[data-testid="risk-split-chart-legend"]')
    if(!legendRoot) return

    const items = [
        {
            label: 'Low Risk',
            value: low,
            color: COLORS.low
        },
        {
            label: 'Medium Risk',
            value: med,
            color: COLORS.medium
        },
        {
            label: 'High Risk',
            value: high,
            color: COLORS.high
        },
    ]

    legendRoot.innerHTML = items.map(({ label, value, color }) => {
        const p = percent(value, total)

        return `
        <div class="legend-card-items">
            <div class="legend-icon" style="background-color:${color}"></div>
            <span class="text-gray-600">${label}: ${value} (${fmtPct(p)})</span>
        </div>`;
    }).join('')
}

