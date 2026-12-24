"use client";

import { MinusIcon, PlusIcon } from "./Icons";

export default function QtyPicker({
  value,
  onChange,
  max = 10,
  small = false,
  label = "item",
}: {
  value: number;
  onChange: (n: number) => void;
  max?: number;
  small?: boolean;
  label?: string;
}) {
  const h = small ? "h-9" : "h-12";
  const w = small ? "w-9" : "w-12";
  return (
    <div className={`inline-flex items-center rounded-full border border-[#c9c1b4] bg-white ${h}`}>
      <button type="button" className={`${w} ${h} grid place-items-center`} aria-label={`Decrease quantity of ${label}`} onClick={() => onChange(value - 1)}>
        <MinusIcon />
      </button>
      <span className="min-w-6 text-center font-medium" aria-live="polite">{value}</span>
      <button type="button" className={`${w} ${h} grid place-items-center disabled:opacity-30`} aria-label={`Increase quantity of ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        <PlusIcon />
      </button>
    </div>
  );
}
