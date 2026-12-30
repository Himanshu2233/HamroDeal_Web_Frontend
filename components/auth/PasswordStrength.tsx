import { passwordStrength } from "@/lib/password-strength";

// Index = score. Each level has a word and a bar colour.
const levels = [
  { label: "", bar: "" },
  { label: "Too weak", bar: "bg-red-600" },
  { label: "Fair", bar: "bg-[#2563eb]" },
  { label: "Good", bar: "bg-[#2563eb]" },
  { label: "Strong", bar: "bg-emerald-600" },
];

export function PasswordStrength({ id, password }: { id: string; password: string }) {
  const score = passwordStrength(password);
  const { label, bar } = levels[score];

  return (
    <div className="flex items-center gap-3">
      <div aria-hidden className="flex flex-1 gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            // A bar is coloured when the score has reached it, grey otherwise.
            className={`h-1.5 flex-1 rounded-full transition-colors duration-150 ${
              step <= score ? bar : "bg-[#e4e9f0]"
            }`}
          />
        ))}
      </div>
      {/* The element stays on the page even when empty: a live region must
          already exist for its later changes to be announced.
          `sr-only` hides the prefix visually but keeps it for screen readers. */}
      <p id={id} role="status" className="min-w-[72px] text-right text-[12px] font-semibold text-[#637187]">
        {label && <span className="sr-only">Password strength: </span>}
        {label}
      </p>
    </div>
  );
}