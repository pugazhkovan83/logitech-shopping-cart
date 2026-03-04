import React, { memo, useContext } from "react";
import styles from "./ThemeToggle.module.css";
import { ThemeContext } from "../../context/ThemeContext";

export const ThemeToggle: React.FC = memo(() => {
  const { theme, toggleTheme } = useContext(ThemeContext)!;

  return (
    <div className={styles.switcher}>
      <button
        onClick={toggleTheme}
        className={`${styles.option} ${theme === "light" ? styles.active : ""}`}
      >
        Light
      </button>
      <button
        onClick={toggleTheme}
        className={`${styles.option} ${theme === "dark" ? styles.active : ""}`}
      >
        Dark
      </button>
    </div>
  );
});
