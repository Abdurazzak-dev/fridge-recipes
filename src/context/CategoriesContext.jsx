import { useContext, createContext } from "react";

export const CategoriesContext = createContext(null);

export function useCategories() {
    return useContext(CategoriesContext);
}