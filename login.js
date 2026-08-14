import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";



    // For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDbJHLwRWRpSy3lPqbbOWz_4DfzwHOFSJ0",
  authDomain: "markazuddin-gaibandha.firebaseapp.com",
  projectId: "markazuddin-gaibandha",
  storageBucket: "markazuddin-gaibandha.firebasestorage.app",
  messagingSenderId: "45229328541",
  appId: "1:45229328541:web:c14aebae527a4c4222ec74",
  measurementId: "G-Q51J67ZRJP"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();


const button = document.getElementById("googleLoginBtn");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("errorMessage");


button.addEventListener("click", async () => {

    button.disabled = true;

    loading.style.display = "flex";

    errorBox.style.display = "none";

    try {

        const result = await signInWithPopup(
            auth,
            provider
        );

        const user = result.user;

        console.log("LOGIN SUCCESS:", user.email);

        window.location.href = "index.html";

    } catch (error) {

        console.error("FIREBASE LOGIN ERROR:", error);

        button.disabled = false;

        loading.style.display = "none";

        errorBox.style.display = "block";

        errorBox.textContent =
            "Login করা যায়নি: " + error.code;

    }

});
