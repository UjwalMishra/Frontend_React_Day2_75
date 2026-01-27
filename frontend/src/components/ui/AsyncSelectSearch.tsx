import AsyncSelect from "react-select/async";
import type { StylesConfig, GroupBase } from "react-select";
import type { Option } from "../../types/select";

interface ApiUser {
    id: number;
    firstName: string;
    lastName: string;
}

interface UsersApiResponse {
    users: ApiUser[];
}

const baseStyles: StylesConfig<Option, false, GroupBase<Option>> = {
    control: (base, state) => ({
        ...base,
        minHeight: "40px",
        borderRadius: "6px",
        borderColor: state.isFocused ? "#94a3b8" : "#e2e8f0",
        boxShadow: "none",
    }),
};

interface AsyncSearchSelectProps {
    value: Option | null;
    onChange: (newValue: Option | null) => void;
    placeholder?: string;
}

export default function AsyncSearchSelect({
    value,
    onChange,
    placeholder = "Search values"
}: AsyncSearchSelectProps) {

    const loadOptions = async (inputValue: string): Promise<Option[]> => {
        if (!inputValue) return [];

        try {
            const res = await fetch(
                `https://dummyjson.com/users/search?q=${inputValue}`
            );
            const data: UsersApiResponse = await res.json();

            return data.users.map((user: ApiUser) => ({
                value: user.id,
                label: `${user.firstName} ${user.lastName}`,
            }));
        } catch (error) {
            console.error("Error loading options:", error);
            return [];
        }
    };

    return (
        <AsyncSelect<Option>
            cacheOptions
            defaultOptions
            loadOptions={loadOptions}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            styles={baseStyles}
            isClearable
        />
    );
}
