export const $ = <T extends Element = HTMLElement>(sel: string) => document.querySelector<T>(sel)

export const setText = (sel: string, txt: string | number) => {
    const el = $<HTMLElement>(sel)
    if (el) el.textContent = String(txt)
}

export const num2 = (n: number) => new Intl.NumberFormat(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)

export function setBarAfterCount(countSel: string, percent: number) {
    const countEl = $<HTMLElement>(countSel)
    if (!countEl) return

    const row = countEl.closest('.flex')
    const outer = (row?.nextElementSibling as HTMLElement) || null
    const inner = (outer?.firstElementChild as HTMLElement) || null

    if (inner) inner.style.width = `${Math.max(0, Math.min(100, percent))}%`
}

