import { createContext, useState } from "react";

export const TrustContext = createContext();

const TrustProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);

  return (
    <TrustContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </TrustContext.Provider>
  );
};

export default TrustProvider;
