"use client";

export default function MobileCategorySelect({
  label,
  options,
  defaultValue = "",
}) {
  return (
    <label className="block md:hidden">
      <span className="sr-only">{label}</span>
      <select
        aria-label={label}
        defaultValue={defaultValue}
        onChange={(event) => {
          if (event.currentTarget.value) {
            window.location.assign(event.currentTarget.value);
          }
        }}
        className="w-full rounded-xl border border-[#dbe3f3] bg-white px-4 py-3 text-sm font-semibold text-navy shadow-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      >
        <option value="" disabled>
          {label}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
