
import type { Option } from "../../types/select";
import BaseSelect from "./BaseSelect";

type Props = {
    options: Option[];
    value: Option | null;
    onChange: (v: Option | null) => void;
    placeholder?: string;
};

export default function SearchableSelect({
    options,
    value,
    onChange,
    placeholder,
}: Props) {
    return (
        <BaseSelect<Option>
            options={options}
            value={value}
            onChange={onChange}
            isSearchable
            isClearable
            placeholder={placeholder}
        />
    );
}