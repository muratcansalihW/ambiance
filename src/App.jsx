import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RoomDetail from "./pages/RoomDetail";
import { useAmbiance } from "./context/AmbianceContext";
import "./styles.css";

function IconSun() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 2.5v2.5M12 19v2.5M21.5 12H19M5 12H2.5M18.6 5.4l-1.8 1.8M7.2 16.8l-1.8 1.8M18.6 18.6l-1.8-1.8M7.2 7.2 5.4 5.4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconMoon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M21 14.5A8.5 8.5 0 0 1 9.5 3a7.5 7.5 0 1 0 11.5 11.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconBulb() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 14.5c-1.7-1.1-2.8-3-2.8-5.1A6.8 6.8 0 0 1 12 2.6a6.8 6.8 0 0 1 6.8 6.8c0 2.1-1.1 4-2.8 5.1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 18h6M10 21h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 14.5h6V18H9v-3.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Switch({ label, checked, onToggle, disabled = false, icon }) {
  return (
    <div className={`switch ${disabled ? "switch--disabled" : ""}`}>
      <div className="switch__label">
        <span className="switch__icon" aria-hidden="true">
          {icon}
        </span>
        <span>{label}</span>
      </div>

      {/* input + track aynı label içinde => tıklama garanti */}
      <label className="switch__control">
        <input
          className="switch__input"
          type="checkbox"
          checked={checked}
          onChange={onToggle}
          disabled={disabled}
        />
        <span className="switch__track" aria-hidden="true">
          <span className="switch__thumb" />
        </span>
      </label>
    </div>
  );
}

export default function App() {
  const { theme, lightsOn, toggleTheme, toggleLights } = useAmbiance();
  const isNight = theme === "night";

  return (
    <div className={`app ${theme}`}>
      <header className="header">
        <div className="brand">Ambiance</div>

        <div className="headerControls">
          <Switch
            label="Mode"
            checked={isNight}
            onToggle={toggleTheme}
            icon={isNight ? <IconMoon /> : <IconSun />}
          />

          <Switch
            label="Lights"
            checked={lightsOn}
            onToggle={toggleLights}
            disabled={!isNight && !lightsOn}
            icon={<IconBulb />}
          />
        </div>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/room/:id" element={<RoomDetail />} />
        </Routes>
      </main>
    </div>
  );
}
