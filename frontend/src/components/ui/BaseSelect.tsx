import Select, { type StylesConfig, type GroupBase } from "react-select";
import type { BaseSelectProps, Option } from "../../types/select";

const baseStyles: StylesConfig<Option, boolean, GroupBase<Option>> = {
    control: (base, state) => ({
        ...base,
        minHeight: "40px",
        borderRadius: "6px",
        borderColor: state.isFocused ? "#94a3b8" : "#e2e8f0",
        boxShadow: "none",
        ":hover": {
            borderColor: "#94a3b8",
        },
    }),
    option: (base, state) => ({
        ...base,
        backgroundColor: state.isSelected
            ? "#e0e7ff"
            : state.isFocused
                ? "#f1f5f9"
                : "white",
        color: "#0f172a",
        cursor: "pointer",
    }),
    placeholder: (base) => ({
        ...base,
        color: "#94a3b8",
        fontSize: "14px",
    }),
    singleValue: (base) => ({
        ...base,
        fontSize: "14px",
        color: "#0f172a",
    }),
};

export default function BaseSelect<
    OptionType = Option,
    IsMulti extends boolean = false,
    Group extends GroupBase<OptionType> = GroupBase<OptionType>
>(props: BaseSelectProps<OptionType, IsMulti, Group>) {
    return (
        <Select
            {...props}
            styles={{ ...baseStyles, ...props.styles } as StylesConfig<OptionType, IsMulti, Group>}
            className="text-sm"
            classNamePrefix="select"
        />
    );
}
