import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [city, setCity] = useState(null);

  return (
    <AppContext.Provider value={{ city, setCity }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
