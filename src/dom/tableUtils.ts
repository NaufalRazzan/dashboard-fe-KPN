export function getColor(status: string){
    const s = status.toUpperCase()

    if (s === "LOW" || s === "COMPLIANT")
        return { bg: "bg-green-100", text: "text-green-800", border: "border-green-200" };
    if (s === "MEDIUM" || s === "UNDER REVIEW")
        return { bg: "bg-yellow-100", text: "text-yellow-800", border: "border-yellow-200" };
    if (s === "HIGH" || s === "NON-COMPLIANT")
        return { bg: "bg-red-100", text: "text-red-800", border: "border-red-200" };
    
    return { bg: "bg-gray-100", text: "text-gray-800", border: "border-gray-200" };
}