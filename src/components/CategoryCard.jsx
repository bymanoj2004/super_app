import { Check } from "lucide-react";

export default function CategoryCard({ category, selected, onToggle }) {
  return (
    <button
      type="button"
      className={`category-card ${selected ? "is-selected" : ""}`}
      style={{ "--accent": category.accent, backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.08), rgba(0,0,0,.72)), url(${category.image})` }}
      onClick={onToggle}
      aria-pressed={selected}
    >
      <span>{category.name}</span>
      <i>{selected && <Check size={20} />}</i>
    </button>
  );
}
