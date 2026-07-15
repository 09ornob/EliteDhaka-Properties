import { createContext, useContext } from "react";

export const ThemeContext = createContext({ darkMode: false, setDarkMode: () => {} });

export const useTheme = () => useContext(ThemeContext);
