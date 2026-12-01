"use client";

import { LANGUAGES, LangCode } from "@/lib/languages";

interface LanguageSelectProps {
  value: LangCode;
  onChange: (value: LangCode) => void;
  label?: string;
  disabled?: boolean;
}

export default function LanguageSelect({
  value,
  onChange,
  label = "Select Language",
  disabled = false,
}: LanguageSelectProps) {
  return (
    <div className="w-full">
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value as LangCode)}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {LANGUAGES.map((language) => (
          <option key={language.code} value={language.code}>
            {language.native} ({language.name})
          </option>
        ))}
      </select>
    </div>
  );
}