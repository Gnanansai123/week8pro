import React, { createContext, useContext, useState } from "react";
import "./App.css";

/* ----------- CREATE CONTEXT ----------- */

const ThemeContext = createContext();
const AuthContext = createContext();

/* ----------- NAVBAR COMPONENT ----------- */

function Navbar() {

  const { theme } = useContext(ThemeContext);

  console.log("Navbar Re-rendered");

  return (
    <div className={theme === "light" ? "light" : "dark"}>
      <h2>React Context API Example</h2>
    </div>
  );
}

/* ----------- THEME BUTTON ----------- */

function ThemeToggle() {

  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme}>
      Current Theme: {theme}
    </button>
  );
}

/* ----------- LOGIN BUTTON ----------- */

function LoginButton() {

  const { isLoggedIn, login, logout } = useContext(AuthContext);

  return (
    <div>
      {isLoggedIn ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </div>
  );
}

/* ----------- PROFILE COMPONENT ----------- */

function Profile() {

  const { isLoggedIn } = useContext(AuthContext);

  console.log("Profile Re-rendered");

  return (
    <div>
      {isLoggedIn ? <h3>Welcome User</h3> : <h3>Please Login</h3>}
    </div>
  );
}

/* ----------- MAIN APP ----------- */

function App() {

  const [theme, setTheme] = useState("light");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);

  return (

    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <AuthContext.Provider value={{ isLoggedIn, login, logout }}>

        <div className="App">

          <Navbar />

          <ThemeToggle />

          <LoginButton />

          <Profile />

        </div>

      </AuthContext.Provider>
    </ThemeContext.Provider>

  );
}

export default App;