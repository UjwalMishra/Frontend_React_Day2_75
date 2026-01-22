import type { GroupBase, Props as SelectProps } from "react-select";

export type Option = {
  value: string | number;
  label: string;
};

export type StatusOption = Option & {
  color: string;
};

export type GroupedOption<T = Option> = GroupBase<T>;

export type FormState = {
  basic: readonly Option[] | null;     
  searchable: Option | null; 
  asyncUser: Option | null;
  status: StatusOption | null;
};

export interface BaseSelectProps<
  OptionType = Option,
  IsMulti extends boolean = false,
  Group extends GroupBase<OptionType> = GroupBase<OptionType>
> extends SelectProps<OptionType, IsMulti, Group> {}
