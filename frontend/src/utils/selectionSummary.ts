import type { FormState } from "../types/select";

export type SummaryItem = {
    label: string;
    value: string;
    color?: string;
};

export function buildSelectionSummary(data: FormState): SummaryItem[] {
    return [
        {
            label: "Basic Select",
            value: data.basic?.map(o => o.label).join(", ") || "None",
        },
        {
            label: "Searchable",
            value: data.searchable?.label || "None",
        },
        {
            label: "Async API",
            value: data.asyncUser?.label || "None",
        },
        {
            label: "Status",
            value: data.status?.label || "None",
            color: data.status?.color,
        },
    ];
}
