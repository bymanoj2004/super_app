import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CategoryCard from "../components/CategoryCard.jsx";
import { categories } from "../data/categories.js";
import { useStore } from "../store/useStore.js";

export default function Categories() {
  const navigate = useNavigate();
  const savedCategories = useStore((state) => state.categories);
  const setCategories = useStore((state) => state.setCategories);
  const [selected, setSelected] = useState(savedCategories);

  const canContinue = selected.length >= 3;

  function toggleCategory(name) {
    setSelected((current) => (current.includes(name) ? current.filter((item) => item !== name) : [...current, name]));
  }

  function continueToDashboard() {
    if (!canContinue) return;
    setCategories(selected);
    navigate("/dashboard");
  }

  return (
    <main className="selection-page app-shell">
      <header className="topbar">
        <div>
          <p>Personalization</p>
          <h1>Choose your entertainment mix</h1>
        </div>
        <button className="primary-button" type="button" disabled={!canContinue} onClick={continueToDashboard}>
          Continue <ArrowRight size={18} />
        </button>
      </header>

      <div className="selection-summary">
        <strong>{selected.length}/3 selected</strong>
        <span>Pick at least three categories to unlock your dashboard.</span>
      </div>

      <section className="category-grid">
        {categories.map((category) => (
          <CategoryCard key={category.name} category={category} selected={selected.includes(category.name)} onToggle={() => toggleCategory(category.name)} />
        ))}
      </section>
    </main>
  );
}
