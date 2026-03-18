import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyAmbzRxqYFti6IEksy2WunKCVa_v8Gg0F0",
    authDomain: "market-digital-3d10e.firebaseapp.com",
    projectId: "market-digital-3d10e",
    storageBucket: "market-digital-3d10e.firebasestorage.app",
    messagingSenderId: "368580098929",
    appId: "1:368580098929:web:7e005211ceb83b3b9794d0",
    measurementId: "G-Q985QSMDDT"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --- Auth Logic ---
const authForm = document.getElementById('auth-form');
let isLogin = true;

authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (isLogin) {
        signInWithEmailAndPassword(auth, email, password)
            .catch(err => alert(err.message));
    } else {
        createUserWithEmailAndPassword(auth, email, password)
            .catch(err => alert(err.message));
    }
});

onAuthStateChanged(auth, (user) => {
    if (user) {
        document.getElementById('auth-container').classList.add('hidden');
        document.getElementById('app-content').classList.remove('hidden');
        loadProducts();
    } else {
        document.getElementById('auth-container').classList.remove('hidden');
        document.getElementById('app-content').classList.add('hidden');
    }
});

// --- Market Logic ---
async function loadProducts(category = 'all') {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = 'กำลังโหลด...';
    
    let q = collection(db, "products");
    if (category !== 'all') {
        q = query(q, where("category", "==", category));
    }

    const querySnapshot = await getDocs(q);
    grid.innerHTML = '';
    
    querySnapshot.forEach((doc) => {
        const item = doc.data();
        grid.innerHTML += `
            <div class="product-item">
                <div style="height:150px; background:#eee"></div>
                <div style="padding:15px">
                    <h4>${item.name}</h4>
                    <p style="color:var(--primary)">฿${item.price}</p>
                    <small>${item.faculty}</small>
                    <button class="chat-btn">แชทสอบถาม</button>
                </div>
            </div>
        `;
    });
}

// --- Splitter Logic ---
window.calculateSplit = () => {
    const total = document.getElementById('total-amount').value;
    const people = document.getElementById('total-people').value;
    if (total && people) {
        const result = (total / people).toFixed(2);
        document.getElementById('split-result').innerHTML = `จ่ายคนละ: <strong>฿${result}</strong>`;
    }
};

// Logout Function
document.getElementById('logout-btn').addEventListener('click', () => signOut(auth));
