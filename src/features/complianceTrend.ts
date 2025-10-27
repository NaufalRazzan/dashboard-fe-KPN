import { Chart } from "chart.js/auto";
import { getSummary, normalize, sel, setSummaryUI, type TrendArray, type TrendPoint } from "../dom/trendsUtils";

function getExisting(canvas: HTMLCanvasElement){
    return Chart.getChart(canvas) as Chart | undefined;
}

export function renderComplianceTrend(trend?: TrendPoint[] | TrendArray){
    const canvas = document.querySelector<HTMLCanvasElement>(sel)
    if(!canvas) return;

    const { labels, values } = normalize(trend)
    const dataPct = values.map(v => (Number.isFinite(v) ? (v <= 1 ? v * 100 : v) : 0))

    const existing = getExisting(canvas)
    if(existing){
        existing.data.labels = labels
        if(existing.data.datasets.length === 0) {
            existing.data.datasets.push({
                label: 'Compliance Rate Trend (Last 12 Months)',
                data: dataPct,
                borderColor: 'rgb(37, 99, 235)',
                borderWidth: 2,
                pointRadius: 2,
                pointHoverRadius: 3,
                tension: 0.25,
                fill: false,
            });
        }
        else{
            existing.data.datasets[0].data = dataPct
        }
        existing.update('none')

        return;
    }

    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | null;
    if(!ctx) return

    new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Compliance Rate Trend (Last 12 Months)',
                data: dataPct,
                borderColor: 'rgb(37, 99, 235)',
                borderWidth: 2,
                pointRadius: 2,
                pointHoverRadius: 3,
                tension: 0.25,
                fill: false,
            }],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { 
                mode: 'index', 
                intersect: false 
            },
            scales: {
                y: {
                    suggestedMin: 0,
                    suggestedMax: 100,
                    ticks: {
                        callback: v => `${v}%`
                    },
                    grid: { 
                        color: 'rgba(0,0,0,0.05)'
                    }
                },
                x: {
                    grid: {
                        display: true
                    }
                }
            },
            plugins: {
                legend: {
                    display: true
                },
                tooltip: {
                    callbacks: {
                        label: c => ` ${c.parsed.y?.toFixed(2)}%`
                    }
                }
            },
            animation: {
                duration: 350, 
                easing: 'easeOutCubic'
            }
        }
    });

    if(import.meta.hot){
        import.meta.hot.dispose(() => {
            const ch = getExisting(canvas);
            ch?.destroy();
        })
    }

    // set summary ui
    const { current, avg12, mom } = getSummary(values)
    setSummaryUI(current, avg12, mom)
}