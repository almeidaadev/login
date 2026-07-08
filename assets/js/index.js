const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");
const emailShell = document.getElementById("emailShell");
const passShell = document.getElementById("passShell");
const emailErr = document.getElementById("emailErr");
const passErr = document.getElementById("passErr");
const togglePw = document.getElementById("togglePw");
const eyeIcon = document.getElementById("eyeIcon");
const submitBtn = document.getElementById("submitBtn");
const btnText = document.getElementById("btnText");
const btnSpinner = document.getElementById("btnSpinner");
const toast = document.getElementById("toast");

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
}

togglePw.addEventListener("click", () => {
    const isPw = passInput.type === "password";
    passInput.type = isPw ? "text" : "password";
    togglePw.setAttribute(
        "aria-label",
        isPw ? "Ocultar senha" : "Mostrar senha",
    );
    eyeIcon.innerHTML = isPw
        ? '<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.06 21.06 0 0 1 5.06-6.06M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a21.1 21.1 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>'
        : '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"/><circle cx="12" cy="12" r="3"/>';
});

function isValidEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function setError(shell, errEl, msg) {
    shell.classList.add("error");
    errEl.textContent = msg;
    shell.closest(".field").classList.add("shake");
    setTimeout(() => shell.closest(".field").classList.remove("shake"), 300);
}

function clearError(shell, errEl) {
    shell.classList.remove("error");
    errEl.textContent = "";
}

emailInput.addEventListener("input", () => clearError(emailShell, emailErr));
passInput.addEventListener("input", () => clearError(passShell, passErr));

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    if (!emailInput.value.trim()) {
        setError(emailShell, emailErr, "Informe seu e-mail.");
        valid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
        setError(emailShell, emailErr, "E-mail inválido.");
        valid = false;
    } else {
        clearError(emailShell, emailErr);
    }

    if (!passInput.value) {
        setError(passShell, passErr, "Informe sua senha.");
        valid = false;
    } else if (passInput.value.length < 6) {
        setError(passShell, passErr, "Mínimo de 6 caracteres.");
        valid = false;
    } else {
        clearError(passShell, passErr);
    }

    if (!valid) return;

    // Simulação de chamada assíncrona — troque por fetch() para o seu backend real.
    submitBtn.disabled = true;
    btnText.textContent = "Entrando...";
    btnSpinner.style.display = "inline-block";

    setTimeout(() => {
        submitBtn.disabled = false;
        btnText.textContent = "Entrar";
        btnSpinner.style.display = "none";
        showToast("Formulário validado. Conecte ao seu backend aqui.");
    }, 1200);
});

document
    .getElementById("googleBtn")
    .addEventListener("click", () =>
        showToast("Integração com Google ainda não conectada."),
    );

document
    .getElementById("githubBtn")
    .addEventListener("click", () =>
        showToast("Integração com GitHub ainda não conectada."),
    );
document.getElementById("goRegister").addEventListener("click", (e) => {
    e.preventDefault();
    showToast("Ligue este link à sua tela de cadastro.");
});
