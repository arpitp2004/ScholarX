import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // Hardcoded initial state for the demo
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("scholrx_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const loginAsStudent = () => {
    const studentUser = { id: "u1", role: "student", name: "Alex Chen" };
    setUser(studentUser);
    localStorage.setItem("scholrx_user", JSON.stringify(studentUser));
  };

  const loginAsAdmin = () => {
    const adminUser = { id: "a1", role: "admin", name: "Dr. Aris Thorne" };
    setUser(adminUser);
    localStorage.setItem("scholrx_user", JSON.stringify(adminUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("scholrx_user");
  };

  return (
    <UserContext.Provider value={{ user, loginAsStudent, loginAsAdmin, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
