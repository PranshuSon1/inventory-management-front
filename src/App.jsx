import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import { clearAuth, setAuth } from "./api";

export default function App() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  // Auto-login if cookie exists
  useEffect(() => {
    if (Cookies.get("authToken")) {
      setLoggedIn(true);
    }
  }, []);

  const login = () => {
    if (user && pass) {
      setAuth(user, pass);
      setLoggedIn(true);
    }
  };

  const logout = () => {
    clearAuth();
    setLoggedIn(false);
    setUser("");
    setPass("");
  };

  if (!loggedIn) {
    return (
      <div className="d-flex align-items-center justify-content-center vh-100 bg-primary bg-gradient">
        <div className="card shadow-lg p-4" style={{ width: "22rem" }}>
          <div className="card-body">
            <h2 className="card-title text-center mb-4">🔐 Inventory Login</h2>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Username"
                value={user}
                onChange={(e) => setUser(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
              />
            </div>
            <button
              className="btn btn-primary w-100"
              onClick={login}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <Dashboard onLogout={logout} />;
}
