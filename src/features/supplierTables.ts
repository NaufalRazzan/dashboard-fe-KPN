import type { Supplier } from "../api/dashboard";
import { getColor } from "../dom/tableUtils";

export async function renderSuplierTable(suppliers: Supplier[]){
    const table = document.querySelector('[data-testid="supplier-table"]')
    if(!table) return;

    const tbody = table.querySelector("tbody")
    if(!tbody) return;

    tbody.innerHTML = "";

    suppliers.forEach((s) => {
        const risk = getColor(s.riskStatus)
        const leg = getColor(s.legalityStatus)

        const tr = document.createElement("tr")
        tr.className = "border-b border-gray-100 hover:bg-gray-50";
        tr.setAttribute("data-testid", `supplier-row-${s.country.toLowerCase()}`);

        tr.innerHTML = `
            <td class="py-3 px-2 font-medium text-gray-900">${s.country}</td>
            <td class="py-3 px-2 text-right">${s.totalPlots}</td>
            <td class="py-3 px-2 text-right">${s.compliantPlots}</td>
            <td class="py-3 px-2 text-right">${s.area.toFixed(1)}</td>
            <td class="py-3 px-2 text-right">
                <span class="inline-flex px-2 py-1 text-xs font-medium rounded bg-green-100 text-green-800">
                ${s.complianceRate.toFixed(1)}%
                </span>
            </td>
            <td class="py-3 px-2 text-center">
                <div class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold
                ${risk.bg} ${risk.text} ${risk.border}"
                data-testid="risk-badge-${s.country.toLowerCase()}">
                ${s.riskStatus}
                </div>
            </td>
            <td class="py-3 px-2 text-center">
                <div class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold
                ${leg.bg} ${leg.text} ${leg.border}"
                data-testid="legality-badge-${s.country.toLowerCase()}">
                ${s.legalityStatus}
                </div>
            </td>
            <td class="py-3 px-2 text-center">
                <button class="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
                hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3 gap-1"
                data-testid="view-details-${s.country.toLowerCase()}">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link h-3 w-3">
                    <path d="M15 3h6v6"></path>
                    <path d="M10 14 21 3"></path>
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                </svg>
                View Details
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    })
}