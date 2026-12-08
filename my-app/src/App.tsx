import React, { useState, useEffect } from "react";
import "./App.css";

const VALID_LOGIN = "admin@mail.ru";
const VALID_PASSWORD = "secret123";

function App() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [lowVision, setLowVision] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("savedLogin");
    const sessionActive = localStorage.getItem("sessionActive");
    const isLowVision = localStorage.getItem("lowVision") === "true";

    if (saved) {
      setLogin(saved);
      setRememberMe(true);
    }
    if (sessionActive === "true" && saved) {
      setIsSuccess(true);
    }
    if (isLowVision) {
      setLowVision(true);
      document.body.classList.add("low-vision");
    }
  }, []);

  const toggleLowVision = () => {
    const newVal = !lowVision;
    setLowVision(newVal);
    if (newVal) {
      document.body.classList.add("low-vision");
    } else {
      document.body.classList.remove("low-vision");
    }
    localStorage.setItem("lowVision", String(newVal));
  };

  const validateLogin = (val: string) => {
    if (!val.trim()) return "Введите логин";
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRe = /^\+?[\d\s\-()]{7,15}$/;
    if (!emailRe.test(val) && !phoneRe.test(val)) return "Введите email или телефон";
    return "";
  };

  const validatePassword = (val: string) => {
    if (!val) return "Введите пароль";
    if (val.length < 6) return "Минимум 6 символов";
    return "";
  };

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLogin(val);
    setLoginError(validateLogin(val));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPassword(val);
    setPasswordError(validatePassword(val));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lErr = validateLogin(login);
    const pErr = validatePassword(password);
    setLoginError(lErr);
    setPasswordError(pErr);

    if (lErr || pErr) return;

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (login === VALID_LOGIN && password === VALID_PASSWORD) {
        if (rememberMe) {
          localStorage.setItem("savedLogin", login);
          localStorage.setItem("sessionActive", "true");
        } else {
          localStorage.removeItem("savedLogin");
          localStorage.removeItem("sessionActive");
        }
        setIsSuccess(true);
      } else {
        setLoginError("Неверный логин или пароль");
        setPasswordError("Неверный логин или пароль");
      }
    }, 1000);
  };

  const handleLogout = () => {
    setIsSuccess(false);
    setLogin("");
    setPassword("");
    setLoginError("");
    setPasswordError("");
    localStorage.removeItem("savedLogin");
    localStorage.removeItem("sessionActive");
  };

  return (
    <div className="app-container">
      <div
        id="accessibility-toggle"
        className="accessibility-btn"
        title="Режим для слабовидящих"
        onClick={toggleLowVision}
      >
        👁
      </div>

      <header>
        <h1>Добро пожаловать</h1>
      </header>

      <main>
        <section className="card">
          {!isSuccess ? (
            <>
              <h2>Вход</h2>
              <div className="socials">
                <button type="button" className="btn btn-google" onClick={() => alert("Пока что нельзя")}>Google</button>
                <button type="button" className="btn btn-vk" onClick={() => alert("Пока что нельзя")}>VK</button>
                <button
                  type="button"
                  className="btn btn-gosuslugi"
                  onClick={() => alert("Также ваш IP-адрес был отправлен в РКН")}
                >
                  Госуслуги
                </button>
              </div>

              <p className="divider">или</p>

              <form id="loginForm" noValidate onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="login">Логин</label>
                  <input
                    type="text"
                    id="login"
                    className={`input ${loginError ? "error" : login && !loginError ? "success" : ""}`}
                    placeholder="email или телефон"
                    value={login}
                    onChange={handleLoginChange}
                    required
                  />
                  {loginError && <span className="error">{loginError}</span>}
                </div>

                <div className="field">
                  <label htmlFor="password">Пароль</label>
                  <input
                    type="password"
                    id="password"
                    className={`input ${passwordError ? "error" : password && !passwordError ? "success" : ""}`}
                    placeholder="минимум 6 символов"
                    value={password}
                    onChange={handlePasswordChange}
                    required
                  />
                  {passwordError && <span className="error">{passwordError}</span>}
                </div>

                <label>
                  <input
                    type="checkbox"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />{" "}
                  Сохранять сессию
                </label>

                <button type="submit" id="submitBtn" disabled={isLoading}>
                  {isLoading ? "..." : "Войти"}
                </button>
              </form>
            </>
          ) : (
            <div id="success">
              <p className="success-text">Вы вошли!</p>
              <p>
                Логин: <strong>{login}</strong>
              </p>
              <button type="button" id="logoutBtn" onClick={handleLogout}>
                Выйти
              </button>
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>Nikita Markov - 2026</p>
      </footer>
    </div>
  );
}

export default App;
