import { useState } from "react";
import BaseSelect from "../components/ui/BaseSelect";
import SearchableSelect from "../components/ui/SearchableSelect";
import AsyncSearchSelect from "../components/ui/AsyncSelectSearch";
import GroupedStatusSelect from "../components/ui/GroupedStatusSelect";
import type { FormState, Option } from "../types/select";


export default function Dashboard() {
  const options: Option[] = [
    { value: "mango", label: "Mango" },
    { value: "banana", label: "Banana" },
    { value: "grapes", label: "Grapes" },
    { value: "apple", label: "Apple" },
    { value: "strawberry", label: "Strawberry" },
    { value: "pineapple", label: "Pine-Apple" },
  ];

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

        <button
          onClick={() => setSavedData(form)}
          className="mt-6 px-4 py-2 bg-slate-900 text-white rounded-md text-sm font-medium hover:bg-slate-800 transition-colors"
        >
          Save Values
        </button>

        {savedData && (
          <div className="mt-8 pt-6 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-500">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Recently Saved Selection
            </h3>

            <div className="grid gap-3">
              {[
                { label: "Basic Select", value: savedData.basic?.map(o => o.label).join(", ") || "None" },
                { label: "Searchable", value: savedData.searchable?.label || "None" },
                { label: "Async API", value: savedData.asyncUser?.label || "None" },
                {
                  label: "Status",
                  value: savedData.status?.label || "None",
                  color: savedData.status?.color
                },
              ].map((item) => (
                <div key={item.label} className="bg-slate-50 border border-slate-100 rounded-lg p-3 flex justify-between items-center group hover:bg-white hover:border-indigo-100 hover:shadow-sm transition-all duration-300">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{item.label}</span>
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
          </div>
        )}
      </div>
    </div>
  );
}
