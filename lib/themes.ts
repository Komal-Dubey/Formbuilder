export const THEMES = [
  { id: "indigo", label: "Indigo", color: "#4236e6" },
  { id: "sky", label: "Sky", color: "#0369a1" },
  { id: "green", label: "Green", color: "#047857" },
  { id: "rose", label: "Rose", color: "#be123c" },
  { id: "orange", label: "Orange", color: "#c2410c" },
  { id: "slate", label: "Slate", color: "#334155" },
];

export function getThemeColor(id: string) {
  return (THEMES.find((theme) => theme.id === id) ?? THEMES[0]).color;
}
