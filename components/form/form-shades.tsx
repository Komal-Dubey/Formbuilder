export function FormShades() {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-y-0 right-0 h-full w-3/4"
      aria-hidden
    >
      <circle cx="350" cy="30" r="210" className="fill-(--form-light) opacity-30" />
      <circle cx="370" cy="20" r="145" className="fill-(--form-light) opacity-45" />
      <circle cx="390" cy="10" r="80" className="fill-(--form-light) opacity-70" />
      <circle cx="250" cy="330" r="90" className="fill-(--form-dark) opacity-50" />
    </svg>
  );
}
