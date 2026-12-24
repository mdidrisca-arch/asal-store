// Simple text badges for accepted payment methods.
// You can swap these for the official card marks from each brand's media kit.
const methods = ["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay"];

export default function PaymentBadges({ light = false }: { light?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Accepted payment methods">
      {methods.map((m) => (
        <li
          key={m}
          className={`rounded-md px-2 py-1 text-[11px] font-semibold tracking-wide ${
            light ? "bg-white border border-line text-ink" : "bg-white/10 text-white"
          }`}
        >
          {m}
        </li>
      ))}
    </ul>
  );
}
