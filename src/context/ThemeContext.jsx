import { useContext, createContext } from "react";

export const ThemeContext = createContext(null);

export function useTheme() {
  return useContext(ThemeContext);
}
