 // --- FIREBASE INTEGRATION ---
 const firebaseConfig = {
     apiKey: "YOUR_FIREBASE_API_KEY_HERE",
     authDomain: "nexora-platform.firebaseapp.com",
     projectId: "nexora-platform",
     storageBucket: "nexora-platform.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abcdef"
 };

 if (firebaseConfig.apiKey !== "YOUR_FIREBASE_API_KEY_HERE") {
     firebase.initializeApp(firebaseConfig);
     const auth = firebase.auth();
     auth.onAuthStateChanged(user => {
         if (user) {
             document.getElementById('userProfileStatus').innerText = "Account: " + user.email;
             document.getElementById('authBtn').innerText = "Sign Out";
         } else {
             document.getElementById('userProfileStatus').innerText = "Status: Guest User";
             document.getElementById('authBtn').innerText = "Sign In";
         }
     });
 }

 // --- REAL-TIME APIS ---
 async function fetchLiveScienceNews() {
     const container = document.getElementById('spaceNewsContainer');
     try {
         const res = await fetch('https://api.spaceflightnewsapi.net/v4/articles/?limit=6');
         const data = await res.json();
         container.innerHTML = '';
         data.results.forEach(item => {
             container.innerHTML += `
                <div class="sub-card">
                    <h4>${item.title}</h4>
                    <p>${item.summary.substring(0, 110)}...</p>
                    <a href="${item.url}" target="_blank" style="font-size:11px; color:#0284c7; font-weight:bold;">Read Source↗</a>
                </div>`;
         });
     } catch (e) {
         container.innerHTML = "<p>Unable to fetch live news.</p>";
     }
 }

 async function fetchLiveCryptoPrices() {
     const ticker = document.getElementById('cryptoTicker');
     const container = document.getElementById('cryptoCardsContainer');
     try {
         const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true');
         const data = await res.json();

         ticker.innerText = `🔥 LIVE MARKET: BTC $${data.bitcoin.usd} (${data.bitcoin.usd_24h_change.toFixed(2)}%) | ETH $${data.ethereum.usd} | SOL $${data.solana.usd}`;

         if (container) {
             container.innerHTML = `
                <div class="sub-card">
                    <h4>Bitcoin (BTC)</h4>
                    <p style="font-size:18px; font-weight:bold; color:#0284c7;">$${data.bitcoin.usd}</p>
                    <p>24 h Change: ${data.bitcoin.usd_24h_change.toFixed(2)} %</p>
                </div>
                <div class="sub-card">
                    <h4>Ethereum (ETH)</h4>
                    <p style="font-size:18px; font-weight:bold; color:#a855f7;">$${data.ethereum.usd}</p>
                    <p>24 h Change: ${data.ethereum.usd_24h_change.toFixed(2)} %</p>
                </div>`;
         }
     } catch (e) {
         ticker.innerText = "🔥 LIVE MARKET: Stream Active";
     }
 }

 // --- CONTROLS ---
 function switchTab(tabId) {
     document.querySelectorAll('.app-section').forEach(s => s.classList.add('hidden'));
     document.getElementById('tab-' + tabId).classList.remove('hidden');
     if (tabId === 'science') fetchLiveScienceNews();
     if (tabId === 'finance') fetchLiveCryptoPrices();
 }

 function runCodePlayground() {
     const code = document.getElementById('htmlInput').value;
     const iframe = document.getElementById('codePreviewFrame').contentWindow.document;
     iframe.open();
     iframe.write(code);
     iframe.close();
 }

 window.onload = () => {
     runCodePlayground();
     fetchLiveCryptoPrices();
 };

 function openAuthModal() {
     document.getElementById('authModal').classList.remove('hidden');
 }

 function closeAuthModal() {
     document.getElementById('authModal').classList.add('hidden');
 }

 function handleAuthSubmit() {
     const email = document.getElementById('authEmail').value;
     if (email) {
         document.getElementById('userProfileStatus').innerText = "Account: " + email;
         document.getElementById('authBtn').innerText = "Sign Out";
         closeAuthModal();
     }
 }

 function toggleDarkMode() {
     document.body.classList.toggle('dark');
 }

 function filterCards() {
     const query = document.getElementById('globalSearch').value.toLowerCase();
     document.querySelectorAll('.sub-card').forEach(card => {
         card.style.display = card.innerText.toLowerCase().includes(query) ? "flex" : "none";
     });
 }
 // Global State Management
 let currentUser = null;

 // Modal Show/Hide
 function openAuthModal() {
     document.getElementById('authModal').classList.remove('hidden');
 }

 function closeAuthModal() {
     document.getElementById('authModal').classList.add('hidden');
 }

 // User Login / Register Handling
 function handleAuthSubmit() {
     const email = document.getElementById('authEmail').value;
     const password = document.getElementById('authPassword').value;

     if (!email || !password) {
         alert("እባክዎን ኢሜይል እና ፓስወርድ ያስገቡ!");
         return;
     }

     // Temporary Core Logic (Firebase/Backend ከመገናኘቱ በፊት)
     currentUser = {
         email: email,
         id: "NEX-" + Math.floor(100000 + Math.random() * 900000),
         status: "Active Member"
     };

     updateUIState();
     closeAuthModal();
 }

 // Update Interface based on User State
 function updateUIState() {
     const statusText = document.getElementById('userProfileStatus');
     const authBtn = document.getElementById('authBtn');

     if (currentUser) {
         statusText.innerText = `Status: ${currentUser.email} (${currentUser.id})`;
         authBtn.innerText = "Sign Out";
         authBtn.onclick = handleSignOut;
     } else {
         statusText.innerText = "Status: Guest User";
         authBtn.innerText = "Sign In";
         authBtn.onclick = openAuthModal;
     }
 }

 function handleSignOut() {
     currentUser = null;
     updateUIState();
 }
 // Global Chat Logic
 function sendMessage() {
     const input = document.getElementById('chatInput');
     const text = input.value.trim();

     if (!text) return;

     if (!currentUser) {
         alert("መልእክት ለመላክ በመጀመሪያ 'Sign In' በማድረግ ይግቡ!");
         openAuthModal();
         return;
     }

     const chatBox = document.getElementById('chatBox');

     // Create Message Element
     const msgDiv = document.createElement('div');
     msgDiv.className = 'chat-message self';

     const senderSpan = document.createElement('span');
     senderSpan.innerText = currentUser.email;

     const textNode = document.createTextNode(text);

     msgDiv.appendChild(senderSpan);
     msgDiv.appendChild(textNode);

     chatBox.appendChild(msgDiv);

     // Clear Input & Scroll to bottom
     input.value = '';
     chatBox.scrollTop = chatBox.scrollHeight;
 }

 // Enter Key Press Event Listener
 function handleKeyPress(event) {
     if (event.key === 'Enter') {
         sendMessage();
     }
 }

 // 1. Voice to Text (Web Speech API)
 function startSpeechRecognition() {
     const recognition = new(window.SpeechRecognition || window.webkitSpeechRecognition)();
     recognition.lang = 'am-ET'; // አማርኛ ከሆነ 'am-ET'፣ እንግሊዝኛ ከሆነ 'en-US'
     recognition.start();

     recognition.onresult = (event) => {
         const transcript = event.results[0][0].transcript;
         document.getElementById('chatInput').value = transcript;
     };
 }

 // 2. Camera Modal Logic
 async function openCameraModal() {
     const modal = document.getElementById('videoModal');
     const video = document.getElementById('liveVideo');
     modal.classList.remove('hidden');

     try {
         const stream = await navigator.mediaDevices.getUserMedia({ video: true });
         video.srcObject = stream;
     } catch (err) {
         alert("ካሜራውን መክፈት አልተቻለም።");
     }
 }

 function closeCameraModal() {
     const video = document.getElementById('liveVideo');
     const stream = video.srcObject;
     const tracks = stream.getTracks();
     tracks.forEach(track => track.stop()); // ካሜራውን ያጠፋል
     document.getElementById('videoModal').classList.add('hidden');
 }

 // 3. File Upload Handler
 function handleFileUpload(input) {
     const file = input.files[0];
     if (file) {
         alert("ፋይል ተመርጧል: " + file.name + "\n(ይህንን ፋይል ወደ ሰርቨር መላክ ትችላለህ)");
     }
     document.addEventListener("DOMContentLoaded", () => {
         const buttons = document.querySelectorAll(".social-btn");
         buttons.forEach((btn) => {
             btn.addEventListener("click", () => {
                 console.log(`Nexora Global social click:${btn.getAtttribute("aria-label")}`);
             })
         })
     })
 }