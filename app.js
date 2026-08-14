// ==========================================
// MARKAZUDDIN GIBANDHA
// Firebase + Google Login
// ==========================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";


// ==========================================
// FIREBASE CONFIG
// ==========================================

const firebaseConfig = {
    apiKey: "AIzaSyDbJHLwRWRpSy3lPqbbOWz_4DfzwHOFSJ0",
    authDomain: "markazuddin-gaibandha.firebaseapp.com",
    projectId: "markazuddin-gaibandha",
    storageBucket: "markazuddin-gaibandha.firebasestorage.app",
    messagingSenderId: "45229328541",
    appId: "1:45229328541:web:c14aebae527a4c4222ec74",
    measurementId: "G-Q51J67ZRJP"
};


// ==========================================
// INITIALIZE FIREBASE
// ==========================================

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();


// ==========================================
// ADMIN GMAIL
// ==========================================

// এখানে তোমার নির্দিষ্ট Admin Gmail বসাও

const ADMIN_EMAIL = "markazuddeengb@gmail.com";


// ==========================================
// GOOGLE LOGIN
// ==========================================

window.loginWithGoogle = async function () {

    try {

        const result = await signInWithPopup(
            auth,
            provider
        );

        const user = result.user;

        console.log("Login successful:", user.email);

        checkUser(user);

    } catch (error) {

        console.error("Login error:", error);

        alert(
            "Google Login করা যায়নি। আবার চেষ্টা করুন।"
        );

    }

};


// ==========================================
// CHECK USER
// ==========================================

function checkUser(user) {

    const email = user.email;

    console.log("Logged in email:", email);


    if (
        email &&
        email.toLowerCase() ===
        ADMIN_EMAIL.toLowerCase()
    ) {

        // Admin
        showAdminMode(user);

    } else {

        // Normal user
        hideAdminMode();

    }

}


// ==========================================
// ADMIN MODE
// ==========================================

function showAdminMode(user) {

    const badge =
        document.getElementById("adminBadge");

    if (badge) {

        badge.style.display = "block";

        badge.innerHTML =
            `🔐 Admin Mode — ${user.displayName || "Admin"}`;

    }


    const loginButton =
        document.querySelector(".login-btn");


    if (loginButton) {

        loginButton.innerHTML = "🚪 Logout";

        loginButton.onclick = logout;

    }


    console.log(
        "ADMIN ACCESS:",
        user.email
    );

}


// ==========================================
// NORMAL USER
// ==========================================

function hideAdminMode() {

    const badge =
        document.getElementById("adminBadge");

    if (badge) {

        badge.style.display = "none";

    }

}


// ==========================================
// LOGOUT
// ==========================================

async function logout() {

    try {

        await signOut(auth);

        location.reload();

    } catch (error) {

        console.error(
            "Logout error:",
            error
        );

    }

}


// ==========================================
// AUTH STATE
// ==========================================

onAuthStateChanged(auth, (user) => {

    if (user) {

        console.log(
            "Current user:",
            user.email
        );

        checkUser(user);

    } else {

        console.log(
            "No user logged in"
        );

    }

});