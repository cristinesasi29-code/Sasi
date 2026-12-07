/* =====================================
   ACCOUNT STORAGE
===================================== */

/**
 * @typedef {Object} Account
 * @property {string} username
 * @property {string} password
 * @property {string} role
 */

/** @type {Account[]} */
let accounts = JSON.parse(localStorage.getItem("accounts") || "[]");

/** Save accounts to local storage. */
function saveAccounts() {
    localStorage.setItem("accounts", JSON.stringify(accounts));
}


/* =====================================
   INPUT HELPER
===================================== */

/**
 * Get input value safely.
 * @param {string} id
 * @returns {string}
 */
function getInputValue(id) {
    const element = document.getElementById(id);

    return element instanceof HTMLInputElement
        ? element.value
        : "";
}

/**
 * Clear an input field.
 * @param {string} id
 */
function clearInput(id) {
    const element = document.getElementById(id);

    if (element instanceof HTMLInputElement) {
        element.value = "";
    }
}


/* =====================================
   MESSAGE FUNCTION
===================================== */

/**
 * @param {string} id
 * @param {string} message
 */
function showMessage(id, message) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = message;
    }
}


/* =====================================
   HIDE ALL PAGES
===================================== */

function hideAllPages() {
    const pages = [
        "loginPage",
        "registerPage",
        "forgotPasswordPage",
        "mainSystem"
    ];

    pages.forEach(id => {
        const page = document.getElementById(id);

        if (page) {
            page.style.display = "none";
        }
    });
}


/* =====================================
   SHOW LOGIN
===================================== */

function showLogin() {
    hideAllPages();

    const loginPage = document.getElementById("loginPage");

    if (loginPage) {
        loginPage.style.display = "flex";
    }

    showMessage("loginMessage", "");
    showMessage("registerMessage", "");
    showMessage("forgotMessage", "");
}


/* =====================================
   SHOW REGISTER
===================================== */

function showRegister() {
    hideAllPages();

    const registerPage = document.getElementById("registerPage");

    if (registerPage) {
        registerPage.style.display = "flex";
    }

    showMessage("registerMessage", "");
}


/* =====================================
   SHOW FORGOT PASSWORD
===================================== */

function showForgotPassword() {
    hideAllPages();

    const forgotPage = document.getElementById("forgotPasswordPage");

    if (forgotPage) {
        forgotPage.style.display = "flex";
    }

    showMessage("forgotMessage", "");
}


/* =====================================
   REGISTER ACCOUNT
===================================== */

function register() {
    const username = getInputValue("newUsername").trim();
    const password = getInputValue("newPassword");
    const confirm = getInputValue("confirmPassword");

    if (!username || !password || !confirm) {
        showMessage("registerMessage", "Please complete all fields!");
        return;
    }

    if (password.length < 4) {
        showMessage(
            "registerMessage",
            "Password must have at least 4 characters!"
        );
        return;
    }

    if (password !== confirm) {
        showMessage("registerMessage", "Passwords do not match!");
        return;
    }

    const existing = accounts.find(
        user => user.username.toLowerCase() === username.toLowerCase()
    );

    if (existing) {
        showMessage("registerMessage", "Username already exists!");
        return;
    }

    accounts.push({
        username: username,
        password: password,
        role: "customer"
    });

    saveAccounts();

    alert("Account created successfully!");

    clearInput("newUsername");
    clearInput("newPassword");
    clearInput("confirmPassword");

    showLogin();
}


/* =====================================
   LOGIN ACCOUNT
===================================== */

function login() {
    const username = getInputValue("username").trim();
    const password = getInputValue("password");

    if (!username || !password) {
        showMessage(
            "loginMessage",
            "Please enter your username and password!"
        );
        return;
    }

    const user = accounts.find(
        account =>
            account.username.toLowerCase() === username.toLowerCase() &&
            account.password === password
    );

    if (!user) {
        showMessage("loginMessage", "Incorrect username or password!");
        return;
    }

    localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
            username: user.username,
            role: user.role
        })
    );

    clearInput("password");

    showMessage("loginMessage", "");

    showConfirm("Welcome, " + username + "!");

    openMainSystem();
}


/* =====================================
   RESET PASSWORD
===================================== */

function resetPassword() {
    const username = getInputValue("forgotUsername").trim();
    const newPassword = getInputValue("newResetPassword");
    const confirmPassword = getInputValue("confirmResetPassword");

    if (!username || !newPassword || !confirmPassword) {
        showMessage("forgotMessage", "Please complete all fields!");
        return;
    }

    const user = accounts.find(
        account =>
            account.username.toLowerCase() === username.toLowerCase()
    );

    if (!user) {
        showMessage("forgotMessage", "Username not found!");
        return;
    }

    if (newPassword.length < 4) {
        showMessage(
            "forgotMessage",
            "Password must have at least 4 characters!"
        );
        return;
    }

    if (newPassword !== confirmPassword) {
        showMessage("forgotMessage", "Passwords do not match!");
        return;
    }

    user.password = newPassword;

    saveAccounts();

    alert("Password reset successfully!");

    clearInput("forgotUsername");
    clearInput("newResetPassword");
    clearInput("confirmResetPassword");

    showLogin();
}


/* =====================================
   LOGOUT
===================================== */

function logout() {
    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (!confirmLogout) {
        return;
    }

    localStorage.removeItem("loggedInUser");

    alert("Successfully logged out!");

    showLogin();
}


/* =====================================
   GET CURRENT USER
===================================== */

/**
 * @returns {{username: string, role: string} | null}
 */
function getCurrentUser() {
    const user = localStorage.getItem("loggedInUser");

    if (!user) {
        return null;
    }

    try {
        return JSON.parse(user);
    } catch {
        return null;
    }
}


/* =====================================
   MAKE FUNCTIONS AVAILABLE TO HTML
===================================== */

Object.assign(window, {
    showLogin,
    showRegister,
    showForgotPassword,
    register,
    login,
    resetPassword,
    logout,
    getCurrentUser
});