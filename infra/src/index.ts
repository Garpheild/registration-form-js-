const VALID_LOGIN = "admin@mail.ru";
const VALID_PASSWORD = "secret123";

const form = document.getElementById("loginForm") as HTMLFormElement;
const loginInput = document.getElementById("login") as HTMLInputElement;
const passwordInput = document.getElementById("password") as HTMLInputElement;
const rememberMe = document.getElementById("rememberMe") as HTMLInputElement;
const submitBtn = document.getElementById("submitBtn") as HTMLButtonElement;
const loginError = document.getElementById("login-error") as HTMLSpanElement;
const passwordError = document.getElementById("password-error") as HTMLSpanElement;
const successDiv = document.getElementById("success") as HTMLDivElement;
const displayLogin = document.getElementById("displayLogin") as HTMLElement;
const logoutBtn = document.getElementById("logoutBtn") as HTMLButtonElement;
const accessibilityToggle = document.getElementById("accessibility-toggle") as HTMLDivElement;

function validateLogin(val: string): string {
  if (!val.trim()) return "Введите логин";
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRe = /^\+?[\d\s\-()]{7,15}$/;
  if (!emailRe.test(val) && !phoneRe.test(val)) return "Введите email или телефон";
  return "";
}

function validatePassword(val: string): string {
  if (!val) return "Введите пароль";
  if (val.length < 6) return "Минимум 6 символов";
  return "";
}

const showError = (msg: string, el: HTMLElement, input: HTMLInputElement): void => {
  el.textContent = msg;
  input.classList.add("error");
  input.classList.remove("success");
};

const clearError = (el: HTMLElement, input: HTMLInputElement): void => {
  el.textContent = "";
  input.classList.remove("error");
  input.classList.remove("success");
};

function showSuccess(login: string): void {
  form.hidden = true;
  (document.querySelector(".socials") as HTMLElement).hidden = true;
  (document.querySelector(".divider") as HTMLElement).hidden = true;
  (document.querySelector("h2") as HTMLElement).hidden = true;
  displayLogin.textContent = login;
  successDiv.hidden = false;
}

function logout(): void {
  successDiv.hidden = true;
  form.hidden = false;
  (document.querySelector(".socials") as HTMLElement).hidden = false;
  (document.querySelector(".divider") as HTMLElement).hidden = false;
  (document.querySelector("h2") as HTMLElement).hidden = false;
  loginInput.value = "";
  passwordInput.value = "";
  clearError(loginError, loginInput);
  clearError(passwordError, passwordInput);
  localStorage.removeItem("savedLogin");
  localStorage.removeItem("sessionActive");
}

function restoreSession(): void {
  const saved = localStorage.getItem("savedLogin");
  const sessionActive = localStorage.getItem("sessionActive");
  const isLowVision = localStorage.getItem("lowVision");

  if (saved) {
    loginInput.value = saved;
    rememberMe.checked = true;
  }
  if (sessionActive === "true" && saved) {
    showSuccess(saved);
  }
  if (isLowVision === "true") {
    document.body.classList.add("low-vision");
  }
}

form.addEventListener("submit", (e: Event) => {
  e.preventDefault();

  const login = loginInput.value.trim();
  const password = passwordInput.value;

  const loginMsg = validateLogin(login);
  const passMsg = validatePassword(password);

  let ok = true;

  if (loginMsg) {
    showError(loginMsg, loginError, loginInput);
    ok = false;
  } else {
    clearError(loginError, loginInput);
    loginInput.classList.add("success");
  }

  if (passMsg) {
    showError(passMsg, passwordError, passwordInput);
    ok = false;
  } else {
    clearError(passwordError, passwordInput);
    passwordInput.classList.add("success");
  }

  if (!ok) return;

  submitBtn.disabled = true;
  submitBtn.textContent = "...";

  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = "Войти";

    if (login === VALID_LOGIN && password === VALID_PASSWORD) {
      if (rememberMe.checked) {
        localStorage.setItem("savedLogin", login);
        localStorage.setItem("sessionActive", "true");
      } else {
        localStorage.removeItem("savedLogin");
        localStorage.removeItem("sessionActive");
      }
      showSuccess(login);
    } else {
      showError("Неверный логин или пароль", loginError, loginInput);
      showError("Неверный логин или пароль", passwordError, passwordInput);
    }
  }, 1000);
});

loginInput.addEventListener("input", () => {
  const msg = validateLogin(loginInput.value);
  if (msg) {
    showError(msg, loginError, loginInput);
  } else {
    clearError(loginError, loginInput);
    loginInput.classList.add("success");
  }
});

passwordInput.addEventListener("input", () => {
  const msg = validatePassword(passwordInput.value);
  if (msg) {
    showError(msg, passwordError, passwordInput);
  } else {
    clearError(passwordError, passwordInput);
    passwordInput.classList.add("success");
  }
});

logoutBtn.addEventListener("click", logout);
accessibilityToggle.addEventListener("click", () => {
  const isEnabled = document.body.classList.toggle("low-vision");
  localStorage.setItem("lowVision", String(isEnabled));
});

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => alert("Пока что нельзя"));
});

const gosuslugiBtn = document.querySelector(".btn-gosuslugi");
if (gosuslugiBtn) {
  gosuslugiBtn.addEventListener("click", () => alert("Также ваш IP-адрес был отправлен в РКН"));
}

restoreSession();
