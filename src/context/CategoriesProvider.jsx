import { CategoriesContext } from "./CategoriesContext";
import useFetch from "../hooks/useFetch";
import { useMemo } from "react";

export default function CategoriesProvider({ children }) {
  const { data } = useFetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?c=list",
  );

  const categories = useMemo(() => {
    const names = (data?.meals ?? []).map((item) => item.strCategory);
    return ["All categories", ...names];
  }, [data]);

  return (
    <CategoriesContext.Provider value={categories}>
      {children}
    </CategoriesContext.Provider>
  );
}
