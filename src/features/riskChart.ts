import Chart from 'chart.js/auto';
import { type PlotSummary, $, COLORS, fmtPct, percent } from "../dom/chartUtils";

let chart: Chart | null = null

export function renderRiskChart(summary: PlotSummary){
    const canvas = $('[data-testid="risk-split-chart-canvas"]') as HTMLCanvasElement | null
    if(!canvas) return;

    const low = summary.compliant ?? Math.max(0, summary.polygon - summary.mediumRisk - summary.highRisk)
    const medium = summary.mediumRisk ?? 0
    const high = summary.highRisk ?? 0
    const total = Math.max(0, low + medium + high)
    
    const heading = $('[data-testid="risk-split-chart"] h3');
    if (heading) {
        heading.textContent = total > 0 ? `Total Plots: ${total}` : 'No data';
    }

    if (chart) {
        console.log('tes')
        chart.destroy();
        chart = null;
    }

    const ctx = canvas.getContext('2d')
    if(!ctx) return;

    const data = total > 0 ? [low, medium, high] : [1, 1, 1];

    chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            datasets: [{
                data,
                backgroundColor: [COLORS.low, COLORS.medium, COLORS.high],
                borderWidth: 0,
            }],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '60%',
            plugins: {
                tooltip: {
                    callbacks: {
                        label: (ctx) => {
                            const v = ctx.raw as number
                            const p = percent(v, total || 1)
                            return `${ctx.label} : ${v} (${fmtPct(p)})`
                        },
                    },
                },
                legend: { display: true }
            },
        }
    });

    // get the summary
    const legendRoot = document.querySelector('[data-testid="risk-split-chart-legend"]')
    if(!legendRoot) return;

    const q = <T extends Element = Element>(sel: string) => legendRoot.querySelector<T>(sel)

    const pct = (v: number) => (total ? ((v / total) * 100).toFixed(2) : '0.00')

    const update = (testId: string, label: string, value: number) => {
        const icon = q<HTMLDivElement>(`[data-testid="${testId}"]`)
        if(!icon) return;

        const row = icon.closest('.legend-card-items')
        const span = row?.querySelector<HTMLSpanElement>('span')
        if(!span) return;

        span.textContent = `${label}: ${value} (${pct(value)}%)`;
    }

    update('risk-split-chart-legend-low-risk', 'Low Risk', low);
    update('risk-split-chart-legend-medium-risk', 'Medium Risk', medium);
    update('risk-split-chart-legend-high-risk', 'High Risk', high);
}