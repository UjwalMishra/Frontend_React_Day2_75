import type { OptionProps, SingleValueProps } from "react-select";
import type { StatusOption as StatusOptionType, GroupedOption } from "../../types/select";
import BaseSelect from "./BaseSelect";

// grouped + colored options
const groupedOptions: GroupedOption<StatusOptionType>[] = [
    {
        label: "Open",
        options: [
            { value: "new", label: "New", color: "#3b82f6" },
            { value: "in_progress", label: "In Progress", color: "#f59e0b" },
        ],
    },
    {
        label: "Closed",
        options: [
            { value: "completed", label: "Completed", color: "#10b981" },
            { value: "cancelled", label: "Cancelled", color: "#ef4444" },
        ],
    },
];

// custom label with color dot
const StatusOption = ({ innerProps, data }: OptionProps<StatusOptionType, false, GroupedOption<StatusOptionType>>) => (
    <div
        {...innerProps}
        className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer hover:bg-slate-100"
    >
        <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: data.color }}
        />
        <span>{data.label}</span>
    </div>
);

const StatusValue = ({ data }: SingleValueProps<StatusOptionType, false, GroupedOption<StatusOptionType>>) => (
    <div className="flex items-center gap-2">
        <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: data.color }}
        />
        <span>{data.label}</span>
    </div>
);

interface GroupedStatusSelectProps {
    value: StatusOptionType | null;
    onChange: (newValue: StatusOptionType | null) => void;
}

export default function GroupedStatusSelect({ value, onChange }: GroupedStatusSelectProps) {

    return (
        <div className="w-64">
            <BaseSelect<StatusOptionType, false, GroupedOption<StatusOptionType>>
                options={groupedOptions}
                value={value}
                onChange={onChange}
                placeholder="Select status"
                components={{
                    Option: StatusOption,
                    SingleValue: StatusValue,
                }}
                isClearable
            />
        </div>
    );
}
