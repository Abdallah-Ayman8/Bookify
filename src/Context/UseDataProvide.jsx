import { createContext, useEffect, useState } from "react";

const DataContext = createContext();
export default DataContext;
const API_KEY = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;

export function UseDataProvider({ children }) {
  const [query, setQuery] = useState("outliers");
  const [result, setResult] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isLaoding, setIsLaoding] = useState(false);
  const [saved, setSaved] = useState(() => {
    const data = localStorage.getItem("savedBooks");
    return data ? JSON.parse(data) : [];
  });
  useEffect(() => {
    localStorage.setItem("savedBooks", JSON.stringify(saved));
  }, [saved]);
  useEffect(() => {
    async function fetchData() {
      setIsLaoding(true);
      try {
        const params = new URLSearchParams();
        if (query?.trim()) params.set("q", query.trim());
        if (API_KEY) params.set("key", API_KEY);
        const res = await fetch(
          `https://www.googleapis.com/books/v1/volumes?${params.toString()}`,
        );
        const data = await res.json();
        const books = data.items;
        setResult({ books });
      } catch (err) {
        console.error(`Error: ${err}`);
      } finally {
        setIsLaoding(false);
      }
    }
    fetchData();
  }, [query]);
  return (
    <DataContext.Provider
      value={{
        setQuery,
        query,
        result,
        saved,
        setSaved,
        openModal,
        setOpenModal,
        selectedItem,
        setSelectedItem,
        isLaoding,
        setIsLaoding,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}
