import "./ThemeSwitcher.css";
import { useTheme } from "../context/ThemeContext";
import { BsMoonStarsFill, BsSunFill } from "react-icons/bs";
import { MdOutlineWaves } from "react-icons/md";
import { TbSunset2 } from "react-icons/tb";

const THEME_ICONS = {
  dark:   <BsMoonStarsFill style={{ color: "#818cf8" }} />,
  light:  <BsSunFill       style={{ color: "#f59e0b" }} />,
  ocean:  <MdOutlineWaves  style={{ color: "#64ffda" }} />,
  sunset: <TbSunset2       style={{ color: "#ff6b35" }} />,
};

export default function ThemeSwitcher() {
  const { theme, applyTheme, themes } = useTheme();

  return (
    <div className="theme-switcher">
      {Object.entries(themes).map(([key, val]) => (
        <button
          key={key}
          className={`theme-btn ${theme === key ? "active" : ""}`}
          onClick={() => applyTheme(key)}
          title={val.name}
        >
          {THEME_ICONS[key]}
        </button>
      ))}
    </div>
  );
}