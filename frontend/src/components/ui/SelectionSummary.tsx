import type { SummaryItem } from "../../utils/selectionSummary";


type Props = {
    items: SummaryItem[];
};

export default function SelectionSummary({ items }: Props) {
    return (
        <div className="grid gap-3">
            {items.map((item) => (
                <div
                    key={item.label}
                    className="bg-slate-50 border border-slate-100 rounded-lg p-3 flex justify-between items-center group hover:bg-white hover:border-indigo-100 hover:shadow-sm transition-all duration-300"
                >
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        {item.label}
                    </span>

                    <div className="flex items-center gap-2">
                        {item.color && (
                            <span
                                className="w-2 h-2 rounded-full ring-2 ring-white"
                                style={{ backgroundColor: item.color }}
                            />
                        )}
                        <span className="text-sm font-medium text-slate-900 group-hover:text-indigo-600 transition-colors">
                            {item.value}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}
