import { AuthContext } from "./AuthContext";
import { useEffect, useState } from "react";

function toUser(account) {
  return {
    name: account.name,
    email: account.email,
    level: account.level,
    about: account.about,
    photo: account.photo
  };
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [accounts, setAccounts] = useState(() => {
    const saved = localStorage.getItem("accounts");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("accounts", JSON.stringify(accounts));
  }, [accounts]);

  function register(account) {
    const exists = accounts.some((item) => item.email === account.email);
    if (exists) return false;

    setAccounts((prev) => [...prev, account]);
    setUser(toUser(account));
    return true;
  }

  function updateUser(changes) {
  setUser((prev) => ({ ...prev, ...changes }));
  setAccounts((prev) =>
    prev.map((item) =>
      item.email === user.email ? { ...item, ...changes } : item
    )
  );
}

  function login(email, password) {
    const found = accounts.find(
      (item) => item.email === email && item.password === password,
    );
    if (!found) return false;

    setUser(toUser(found));
    return true;
  }

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, updateUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
