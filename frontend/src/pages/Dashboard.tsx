import { useState } from "react";
import BaseSelect from "../components/ui/BaseSelect";
import SearchableSelect from "../components/ui/SearchableSelect";
import AsyncSearchSelect from "../components/ui/AsyncSelectSearch";
import GroupedStatusSelect from "../components/ui/GroupedStatusSelect";
import type { FormState, Option } from "../types/select";

import { buildSelectionSummary } from "../utils/selectionSummary";
import SelectionSummary from "../components/ui/SelectionSummary";
import Button from "../components/common/Button";


const options: Option[] = [
  { value: "mango", label: "Mango" },
  { value: "banana", label: "Banana" },
  { value: "grapes", label: "Grapes" },
  { value: "apple", label: "Apple" },
  { value: "strawberry", label: "Strawberry" },
  { value: "pineapple", label: "Pine-Apple" },
];

export default function Dashboard() {

  const [form, setForm] = useState<FormState>({
    basic: null,
    searchable: null,
    asyncUser: null,
    status: null,
  });

  const [savedData, setSavedData] = useState<FormState | null>(null);

  const update = <K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">
          Overview of your system and recent activity.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="space-y-4">

          {/* Basic (multi) */}
          <div>
            <p className="text-sm text-slate-500 mb-1">Basic Select</p>
            <BaseSelect
              options={options}
              isMulti
              placeholder="Select fruit"
              value={form.basic}
              onChange={(v) => update("basic", v)}
              isClearable
            />
          </div>

          {/* Searchable */}
          <div>
            <p className="text-sm text-slate-500 mb-1">Searchable Select</p>
            <SearchableSelect
              options={options}
              value={form.searchable}
              onChange={(v) => update("searchable", v)}
              placeholder="Search fruit"
            />
          </div>

          {/* Async */}
          <div>
            <p className="text-sm text-slate-500 mb-1">Async API Select</p>
            <AsyncSearchSelect
              value={form.asyncUser}
              onChange={(v) => update("asyncUser", v)}
            />
          </div>

          {/* Grouped */}
          <div>
            <p className="text-sm text-slate-500 mb-1">Status</p>
            <GroupedStatusSelect
              value={form.status}
              onChange={(v) => update("status", v)}
            />
          </div>
        </div>

        <Button
          onClick={() => setSavedData(form)}
          variant="secondary"
          className="mt-6"
        >
          Save Values
        </Button>

        {savedData && (
          <div className="mt-8 pt-6 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-500">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              Recently Saved Selection
            </h3>

            <SelectionSummary
              items={buildSelectionSummary(savedData)}
            />
          </div>
        )}

      </div>
    </div>
  );
}
