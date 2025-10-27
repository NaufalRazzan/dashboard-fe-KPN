export type TrendPoint = { 
    date: string;
    rate: number | string;
}
export type TrendArray = {
    labels: string[];
    values: Array<number | string>;
}

export const sel = '[data-testid="compliance-trend-chart-canvas"]';

export function normalize(trend?: TrendPoint[] | TrendArray){
    if(!trend) return {
        labels: ['Jan', 'Feb', 'Mar', 'Apr'],
        values: [72, 74, 76, 75.1]
    }

    if (Array.isArray(trend)){
        return {
            labels: trend.map(p => (p as any).date),
            values: trend.map(p => Number((p as any).rate))
        }
    }

    return {
        labels: trend.labels,
        values: trend.values.map(Number)
    }
}

// trend sumamry
const $ = <T extends Element = HTMLElement>(sel: string) => document.querySelector<T>(sel)

function to01Array(values: unknown[]): number[] {
  return values
    .map((v) => Number(v))
    .filter((n) => Number.isFinite(n))
    .map((n) => (n > 1 ? n / 100 : n)) // accept 0..100 or 0..1
    .map((n) => Math.max(0, Math.min(1, n))); // clamp just in case
}

export function getSummary(values: number[]): {
    current: number;
    avg12: number;
    mom: number;
} {
    if(!values.length) return { current: 0, avg12: 0, mom: 0 }

    const len = to01Array(values).length
    const current = to01Array(values)[len - 1]
    const prev = values.length > 1 ? values.at(-2)! : current
    const window = values.slice(-12)
    const avg12 = window.reduce((a, b) => a + b, 0) / window.length
    const mom = prev == 0 ? 0 : (current - prev) / prev

    return { current, avg12, mom }
}

export function setSummaryUI(curr: number, avg12: number, mom: number) {
    const root = $<HTMLElement>('[data-testid="compliance-trend-chart-summary"]')
    if(!root) return;

    const blocks = root.querySelectorAll<HTMLElement>('.text-center')
    const setVal = (i: number, text: string, color?: string) => {
        const b = blocks[i]
        if(!b) return;
        const strong = b.querySelector<HTMLElement>('.font-semibold')
        if(!strong) return;
        strong.textContent = text

        if(i === 2){
            strong.classList.remove('text-green-600', 'text-red-600', 'text-gray-700')
            strong.classList.add(color ?? 'text-gray-700')
        }
    };

    const pct1 = (x: number) => `${(x * 100).toFixed(1)}%`
    const pct2 = (x: number) => `${(x * 100).toFixed(2)}%`

    setVal(0, pct1(curr));
    setVal(1, pct2(avg12));

    const momText = `${(mom * 100 >= 0 ? '+' : '')}${(mom * 100).toFixed(1)}%`;
    const momColor = mom > 0 ? 'text-green-600' : mom < 0 ? 'text-red-600' : 'text-gray-700';
    setVal(2, momText, momColor)
}