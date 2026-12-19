const STORAGE_KEY = "cse122_ex22_theme";

const THEME_MODES = [
  {
    name: "light",
    isDark: false,
    statusText: "Đây là giao diện ở chế độ SÁNG (mặc định)."
  },
  {
    name: "dark",
    isDark: true,
    statusText: "Đây là giao diện ở chế độ TỐI (đang bật)."
  }
];

const THEME_MAP = THEME_MODES.reduce((acc, mode) => ({ ...acc, [mode.name]: mode }), {});

const readSavedTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && THEME_MAP[saved] ? saved : "light";
  } catch {
    return "light";
  }
};

const saveTheme = (themeName) => {
  try {
    localStorage.setItem(STORAGE_KEY, themeName);
  } catch {
    // Ignore storage access errors
  }
};

const switchBtn = document.getElementById("theme-switch");
const statusEl = document.getElementById("theme-status");

if (switchBtn && statusEl) {
  let currentTheme = readSavedTheme();

  const applyTheme = (themeName) => {
    const config = THEME_MAP[themeName] || THEME_MAP.light;
    currentTheme = config.name;

    document.body.classList.toggle("dark-mode", config.isDark);
    switchBtn.setAttribute("aria-checked", String(config.isDark));
    statusEl.textContent = config.statusText;
  };

  applyTheme(currentTheme);

  switchBtn.addEventListener("click", () => {
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    saveTheme(nextTheme);
  });
}
