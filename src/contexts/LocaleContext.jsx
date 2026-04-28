import { createContext, useState, useEffect } from "react";
export const LocaleContext = createContext();

const translations = {
  id: {
    login: "Login",
    register: "Register",
    logout: "Logout",
    add: "Tambah",
    title: "Judul",
  },
  en: {
    login: "Login",
    register: "Register",
    logout: "Logout",
    add: "Add",
    title: "Title",
  },
};

export default function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(localStorage.getItem("locale") || "id");

  useEffect(() => {
    localStorage.setItem("locale", locale);
  }, [locale]);

  function toggleLocale() {
    setLocale((prev) => (prev === "id" ? "en" : "id"));
  }

  return <LocaleContext.Provider value={{ locale, toggleLocale, t: translations[locale] }}>{children}</LocaleContext.Provider>;
}
