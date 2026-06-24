import { Clapperboard, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import NewsWidget from "../components/NewsWidget.jsx";
import NotesWidget from "../components/NotesWidget.jsx";
import TimerWidget from "../components/TimerWidget.jsx";
import UserProfileWidget from "../components/UserProfileWidget.jsx";
import WeatherWidget from "../components/WeatherWidget.jsx";
import { useStore } from "../store/useStore.js";

export default function Dashboard() {
  const navigate = useNavigate();
  const resetStore = useStore((state) => state.resetStore);

  function logout() {
    resetStore();
    navigate("/");
  }

  return (
    <main className="dashboard-page app-shell">
      <header className="topbar">
        <div>
          <p>Dashboard</p>
          <h1>The Super App</h1>
        </div>
        <div className="nav-actions">
          <Link className="secondary-button" to="/movies"><Clapperboard size={18} /> Movies</Link>
          <button className="icon-button" type="button" onClick={logout} aria-label="Reset and leave"><LogOut size={18} /></button>
        </div>
      </header>

      <section className="dashboard-grid">
        <UserProfileWidget />
        <WeatherWidget />
        <NewsWidget />
        <TimerWidget />
        <NotesWidget />
      </section>
    </main>
  );
}
