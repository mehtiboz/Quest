// Beach Quest - Application State & Logic

// --- GAME DATA CONFIGURATION ---
const ZONES = {
    "1_giris": {
        id: "1_giris",
        name: "Giriş Alanı (Başlangıç)",
        category: "Başlangıç",
        difficulty: "EASY",
        task: "Hoş geldiniz! Görev masasından takım bilekliklerinizi ve fiziksel pasaport kartınızı teslim alın, görevliyle tanışın ve macerayı başlatın.",
        clue: "Maceranın kapısı! Giriş kapısındaki kayıt masasını bul ve ilk görevini tamamla.",
        shortcut: "QR-GIRIS",
        staffPassword: "BEACHSTART",
        icon: "🌊"
    },
    "2_voleybol": {
        id: "2_voleybol",
        name: "Voleybol Alanı",
        category: "Beach Challenge",
        difficulty: "HARD",
        task: "Kızgın kumlarda mini bir voleybol maçı yapın! Bir servis atışı yapın veya takımca blok kurun. O anı videoya çekin.",
        clue: "Topların havada uçtuğu, plajın en sportif ve rekabetçi alanına git!",
        shortcut: "QR-VOLLEY",
        staffPassword: "VOLLEYWIN",
        icon: "🏐"
    },
    "3_dj": {
        id: "3_dj",
        name: "DJ Booth",
        category: "Sosyal Görev",
        difficulty: "MEDIUM",
        task: "DJ kabinine gidin! Favori yaz şarkınızı tüm takım arkadaşlarınızla birlikte şarkıya eşlik edip en az 20 saniye dans videosu çekin.",
        clue: "Müziğin ritmini takip et, plajın kalbi nerede atıyorsa sonraki görevin orada!",
        shortcut: "QR-DJ",
        staffPassword: "DANCEROCKS",
        icon: "🎵"
    },
    "4_bar": {
        id: "4_bar",
        name: "Beach Bar",
        category: "Komik Görevler",
        difficulty: "MEDIUM",
        task: "Beach Bar'ın önünde dramatik bir 'slow-motion' (ağır çekim) model yürüyüşü yapıp videoya kaydedin!",
        clue: "Sıcaktan bunalanların serinlemek için ilk uğradığı, tropikal içeceklerin hazırlandığı yerdesin.",
        shortcut: "QR-BAR",
        staffPassword: "COOLDOWN",
        icon: "🍹"
    },
    "5_dekor": {
        id: "5_dekor",
        name: "Dekor Alanı",
        category: "QR & Bulmaca",
        difficulty: "EASY",
        task: "Sahildeki en renkli dekoratif tabelayı veya sörf tahtasını bulun. Altında komik ve çılgın bir poz vererek grupça fotoğraf çekilin.",
        clue: "Sahilen en renkli, Instagram'lık fotoğraf dekorunun altında sonraki şifre gizli.",
        shortcut: "QR-DEKOR",
        staffPassword: "PRETTYVIEW",
        icon: "🎨"
    },
    "6_photobooth": {
        id: "6_photobooth",
        name: "360 Video",
        category: "Komik Görevler",
        difficulty: "MEDIUM",
        task: "360 Video platformuna çıkın! Tüm takım arkadaşlarınızla birlikte eğlenceli ve hareketli bir 360 derece video çekilin!",
        clue: "Komik anları ölümsüzleştirdiğin, 360 video platformu seni çağırıyor.",
        shortcut: "QR-360",
        staffPassword: "SPIN360",
        icon: "🎥"
    },
    "7_susporlari": {
        id: "7_susporlari",
        name: "Su Sporları İstasyonu",
        category: "Beach Challenge",
        difficulty: "HARD",
        task: "Su sporları istasyonuna gidin! Oradaki kano, sörf tahtası veya deniz yatağıyla yaratıcı bir grup pozu verip fotoğraf çekinin.",
        clue: "Deniz dalgalarının köpürdüğü, kano ve jet skilerin dizildiği sahil kenarına yönel.",
        shortcut: "QR-WATER",
        staffPassword: "WAVESTRIKE",
        icon: "🏄"
    },
    "8_gunbatimi": {
        id: "8_gunbatimi",
        name: "Gün Batımı Noktası",
        category: "QR & Bulmaca",
        difficulty: "EASY",
        task: "Kızgın kumlara devasa harflerle 'AKIS' yazın, etrafını süsleyin ve dalgalar yutmadan önce fotoğrafını çekin.",
        clue: "Akşamüstü herkesin güneşe veda etmek için toplandığı, sahilin en batı ucundaki seyir noktasına git.",
        shortcut: "QR-SUNSET",
        staffPassword: "SUNSETGOLD",
        icon: "🌅"
    },
    "9_penguen": {
        id: "9_penguen",
        name: "Gizli Bölge (Peluş Penguen)",
        category: "Gizli Görev",
        difficulty: "SECRET",
        task: "Gizli Figürü Bul! Sahilin gizli bir köşesinde saklı duran sevimli peluş pengueni bulun ve onunla grupça en sevimli zafer pozunuzu verip fotoğraf çekinin!",
        clue: "GİZLİ GÖREV! Sahilin kumlarında kutuplardan gelmiş sevimli bir peluş canlı gizlenmiş. Onu bul ve sırrı tamamla!",
        shortcut: "QR-PENGUEN",
        staffPassword: "PENGUINLOVE",
        icon: "🐧"
    },
    "10_final": {
        id: "10_final",
        name: "Final Alanı (Görev Masası)",
        category: "Final",
        difficulty: "FINAL",
        task: "Bulduğunuz peluş pengueni ana görev masasına getirin ve tüm takım üyelerinizle birlikte görevlilerin önünde havaya sıçrayarak 'Zafer Atlayışı' videosu çekin!",
        clue: "FINAL ETABI! Maceraya başladığın yere geri dön, tüm başarılarını tescilleyip kupayı kaldırma zamanı!",
        shortcut: "QR-FINAL",
        staffPassword: "CHAMPION",
        icon: "🏆"
    }
};

const INTERMEDIATE_ZONE_IDS = [
    "2_voleybol",
    "3_dj",
    "4_bar",
    "5_dekor",
    "6_photobooth",
    "7_susporlari",
    "8_gunbatimi"
];

// --- INITIAL STATE ---
let gameState = {
    teamName: "",
    currentStepIndex: 0, // 0 = Start, 1-7 = Intermediate, 8 = Secret, 9 = Final, 10 = Completed
    shuffledSequence: [], // shuffles intermediate zones
    completedZones: {}, // zoneId -> { timestamp }
    startTime: null,
    endTime: null,
    scannedZoneId: null // current active scanned zone info
};

let activeTimer = null;
let html5QrScanner = null;

// --- UTILITY FUNCTIONS ---

// Shuffles array in place
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Load state from localStorage
function loadGameState() {
    const savedState = localStorage.getItem("beach_quest_state");
    if (savedState) {
        try {
            gameState = JSON.parse(savedState);
            return true;
        } catch (e) {
            console.error("Error loading game state, initializing fresh state", e);
        }
    }
    return false;
}

// Save state to localStorage
function saveGameState() {
    localStorage.setItem("beach_quest_state", JSON.stringify(gameState));
}

// Reset state
function resetGame() {
    if (confirm("Macerayı sıfırlamak istediğinize emin misiniz? Tüm ilerlemeniz silinecektir.")) {
        localStorage.removeItem("beach_quest_state");
        window.location.href = window.location.pathname; // Reload without parameters
    }
}

// Format duration into hh:mm:ss
function formatDuration(start, end) {
    if (!start) return "00:00";
    const endTime = end ? new Date(end) : new Date();
    const diffMs = endTime - new Date(start);
    const diffHrs = Math.floor(diffMs / 3600000);
    const diffMins = Math.floor((diffMs % 3600000) / 60000);
    const diffSecs = Math.floor((diffMs % 60000) / 1000);

    const hrsStr = diffHrs > 0 ? `${diffHrs.toString().padStart(2, '0')}:` : '';
    const minsStr = diffMins.toString().padStart(2, '0');
    const secsStr = diffSecs.toString().padStart(2, '0');

    return `${hrsStr}${minsStr}:${secsStr}`;
}

// Display Toast alert
function showToast(message, type = "error") {
    const toast = document.getElementById("toast-alert");
    toast.textContent = message;
    toast.className = `toast-msg ${type} show`;
    setTimeout(() => {
        toast.className = `toast-msg ${type}`;
    }, 3500);
}

// --- RENDERING & NAVIGATION ---

// Switches active screen with animation
function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(scr => {
        scr.classList.remove("active");
    });
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add("active");
        window.scrollTo(0, 0);
    }
}

// Initialize interface based on current state
function updateUI() {
    if (!gameState.teamName) {
        showScreen("landing-screen");
        document.getElementById("bottom-passport-bar").style.display = "none";
        return;
    }

    // Show persistent bottom bar if game is active and not completed
    if (gameState.currentStepIndex < 10) {
        document.getElementById("bottom-passport-bar").style.display = "flex";
        document.getElementById("bottom-team-name").textContent = gameState.teamName;
    } else {
        document.getElementById("bottom-passport-bar").style.display = "none";
    }

    // Handle completed state
    if (gameState.currentStepIndex >= 10) {
        renderFinishScreen();
        return;
    }

    // Determine currently expected zone
    const currentExpectedZoneId = getCurrentExpectedZoneId();
    const currentZone = ZONES[currentExpectedZoneId];

    // Main Game Dashboard rendering
    document.getElementById("team-badge-text").textContent = gameState.teamName;

    // Render Stamps
    renderPassportStamps();

    // Guidance Card
    document.getElementById("guidance-zone-title").textContent = currentZone.name;
    document.getElementById("guidance-clue").textContent = currentZone.clue;
    document.getElementById("guidance-icon-box").textContent = currentZone.icon;

    // Show Dashboard
    showScreen("dashboard-screen");

    // If there is currently a scanned zone loaded, display its task
    if (gameState.scannedZoneId) {
        renderTaskScreen(gameState.scannedZoneId);
    }
}

// Get the zone ID the player is currently supposed to scan
function getCurrentExpectedZoneId() {
    const idx = gameState.currentStepIndex;
    if (idx === 0) return "1_giris";
    if (idx >= 1 && idx <= 7) {
        return gameState.shuffledSequence[idx - 1];
    }
    if (idx === 8) return "9_penguen";
    if (idx === 9) return "10_final";
    return null;
}

// Renders the passport stamp card visually (Section 6 Passport style)
function renderPassportStamps() {
    const stampContainer = document.getElementById("passport-stamps-container");
    stampContainer.innerHTML = "";

    // We have 10 steps total: Giriş (1), 7 Intermediates (2-8), Secret (9), Final (10)
    for (let i = 0; i < 10; i++) {
        let zoneId = "";
        let displayName = "";

        if (i === 0) {
            zoneId = "1_giris";
            displayName = "Giriş";
        } else if (i === 8) {
            zoneId = "9_penguen";
            displayName = "Gizli";
        } else if (i === 9) {
            zoneId = "10_final";
            displayName = "Final";
        } else {
            zoneId = gameState.shuffledSequence[i - 1];
            displayName = `G${i}`;
        }

        const isCompleted = gameState.completedZones[zoneId] !== undefined;
        const isCurrent = (gameState.currentStepIndex === i);

        const stampElement = document.createElement("div");
        stampElement.className = `passport-stamp ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`;
        
        let iconHtml = '<i class="lucide-palm-tree">🌴</i>';
        if (i === 9) iconHtml = '<i>🏆</i>';
        if (i === 8) iconHtml = '<i>🐧</i>';

        stampElement.innerHTML = `
            ${iconHtml}
            <span class="stamp-number">${displayName}</span>
        `;
        
        // Show tooltip or info on click
        stampElement.addEventListener("click", () => {
            const zone = ZONES[zoneId];
            if (isCompleted) {
                showToast(`✅ [${zone.name}] tamamlandı!`, "success");
            } else if (isCurrent) {
                showToast(`🔍 Şimdiki Hedef: [${zone.name}] alanındaki QR'ı bulmalısınız!`, "info");
            } else {
                showToast(`🔒 Bu bölge kilitli. Sırayla ilerlemelisiniz.`, "error");
            }
        });

        stampContainer.appendChild(stampElement);
    }
}

// Renders the task detail screen when a valid QR is scanned
function renderTaskScreen(zoneId) {
    const zone = ZONES[zoneId];
    if (!zone) return;

    // Fill details
    const tagEl = document.getElementById("task-tag-badge");
    tagEl.textContent = zone.category;
    tagEl.className = `task-tag tag-${zone.difficulty.toLowerCase()}`;
    
    document.getElementById("task-title-text").textContent = zone.name;
    document.getElementById("task-desc-text").textContent = zone.task;

    // Handle timer
    const timerContainer = document.getElementById("task-timer-box");
    if (zone.timerSeconds) {
        timerContainer.style.display = "flex";
        initTimer(zone.timerSeconds);
    } else {
        timerContainer.style.display = "none";
        clearInterval(activeTimer);
    }

    // Reset password input
    document.getElementById("staff-password-input").value = "";

    // Show screen
    showScreen("task-screen");
}

// Active task timer logic
function initTimer(seconds) {
    clearInterval(activeTimer);
    let timeLeft = seconds;
    const timerText = document.getElementById("timer-countdown");
    timerText.textContent = `${timeLeft}s`;

    activeTimer = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 0) {
            clearInterval(activeTimer);
            timerText.textContent = "Süre Doldu!";
            showToast("⏱️ Süre doldu! Ama panik yok, görevi tekrarlayıp doğrulama şifresini alabilirsiniz.", "info");
        } else {
            timerText.textContent = `${timeLeft}s`;
        }
    }, 1000);
}

// Renders the bottom sheet passport details
function renderBottomSheetPassport() {
    const listContainer = document.getElementById("passport-grid-list");
    listContainer.innerHTML = "";

    // Display all zones and their status
    Object.keys(ZONES).forEach(key => {
        const zone = ZONES[key];
        const isCompleted = gameState.completedZones[key] !== undefined;
        const currentExpected = getCurrentExpectedZoneId();
        const isCurrent = (key === currentExpected);

        const gridItem = document.createElement("div");
        gridItem.className = `passport-grid-item ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`;

        let statusIcon = "🔒";
        if (isCompleted) statusIcon = "✅";
        else if (isCurrent) statusIcon = "🔍";

        gridItem.innerHTML = `
            <i>${zone.icon}</i>
            <div>
                <div style="font-weight:700;">${zone.name}</div>
                <div style="font-size:0.65rem; color:var(--text-muted);">${statusIcon} ${isCompleted ? 'Tamamlandı' : (isCurrent ? 'Sıradaki Hedef' : 'Kilitli')}</div>
            </div>
        `;
        listContainer.appendChild(gridItem);
    });

    document.getElementById("passport-overlay-modal").classList.add("active");
}

// Render final victory screen
function renderFinishScreen() {
    showScreen("finish-screen");
    document.getElementById("finish-team-name").textContent = gameState.teamName;
    
    const durationStr = formatDuration(gameState.startTime, gameState.endTime);
    document.getElementById("finish-time-val").textContent = durationStr;

    // Trigger dynamic confetti using canvas-confetti library
    triggerVictoryConfetti();
}

function triggerVictoryConfetti() {
    if (typeof confetti === "function") {
        const duration = 5 * 1000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 }
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 }
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }
}

// --- GAME ACTIONS ---

// 1. Initial login - Start Quest
function handleStartQuest(event) {
    event.preventDefault();
    const teamNameInput = document.getElementById("team-name-input").value.trim();
    if (!teamNameInput) {
        showToast("Lütfen takım adınızı yazın!");
        return;
    }

    // Initialize state
    gameState.teamName = teamNameInput;
    gameState.currentStepIndex = 0; // Starts at Giriş Alanı
    gameState.completedZones = {};
    gameState.startTime = new Date().toISOString();
    gameState.endTime = null;
    gameState.scannedZoneId = null;

    // Shuffle intermediate zones (Steps 2 to 8)
    gameState.shuffledSequence = shuffleArray(INTERMEDIATE_ZONE_IDS);

    saveGameState();
    updateUI();
    showToast(`🏖️ Beach Quest Başladı! Takım ${teamNameInput} başarılar diler. İlk QR'ı okutun!`, "success");
}

// 2. Scan QR trigger
function openQRScanner() {
    document.getElementById("qr-scanner-overlay").classList.add("active");
    document.getElementById("manual-code-input").value = "";

    // Initialize real camera scanner using html5-qrcode
    if (typeof Html5Qrcode === "function") {
        setTimeout(() => {
            Html5Qrcode.getCameras().then(devices => {
                if (devices && devices.length > 0) {
                    const cameraId = devices[0].id;
                    // Prefer back camera if available
                    const backCamera = devices.find(device => 
                        device.label.toLowerCase().includes("back") || 
                        device.label.toLowerCase().includes("arka")
                    );
                    const activeCameraId = backCamera ? backCamera.id : cameraId;

                    html5QrScanner = new Html5Qrcode("qr-reader-container");
                    html5QrScanner.start(
                        activeCameraId, 
                        {
                            fps: 10,
                            qrbox: { width: 250, height: 250 }
                        },
                        (qrMessage) => {
                            // On successful scan
                            handleScannedQRContent(qrMessage);
                        },
                        (errorMessage) => {
                            // Silence scan errors to avoid flooding
                        }
                    ).catch(err => {
                        console.error("Camera start error", err);
                    });
                } else {
                    console.warn("No camera device found");
                }
            }).catch(err => {
                console.error("Camera scan permissions error", err);
            });
        }, 500);
    }
}

// Close QR Scanner
function closeQRScanner() {
    document.getElementById("qr-scanner-overlay").classList.remove("active");
    if (html5QrScanner) {
        try {
            html5QrScanner.stop().then(() => {
                html5QrScanner = null;
            });
        } catch (e) {
            html5QrScanner = null;
        }
    }
}

// Parse scanned content (URLs or shortcuts)
function handleScannedQRContent(content) {
    closeQRScanner();
    let detectedZoneId = null;

    // Try parsing as URL first (e.g. https://yourdomain.com/?zone=2_voleybol)
    try {
        if (content.includes("?zone=") || content.includes("&zone=")) {
            const urlObj = new URL(content);
            detectedZoneId = urlObj.searchParams.get("zone");
        } else if (content.startsWith("http")) {
            // URL might be parsed manually
            const params = new URLSearchParams(content.split('?')[1]);
            detectedZoneId = params.get("zone");
        }
    } catch(e) {}

    // Fallback: If not URL, check manual shortcut codes or straight ID
    if (!detectedZoneId) {
        const cleaned = content.trim().toUpperCase();
        // Match with shortcut (e.g. QR-VOLLEY) or direct ID
        const matchedZone = Object.values(ZONES).find(z => 
            z.shortcut === cleaned || 
            z.id.toUpperCase() === cleaned
        );
        if (matchedZone) {
            detectedZoneId = matchedZone.id;
        }
    }

    if (!detectedZoneId && ZONES[content]) {
        detectedZoneId = content;
    }

    if (!detectedZoneId) {
        showToast("⚠️ Geçersiz QR Kod! Lütfen Beach Quest tabelasındaki QR'ı okutun.");
        return;
    }

    processZoneScan(detectedZoneId);
}

// Submit manual code entry in scanner modal
function submitManualCode() {
    const code = document.getElementById("manual-code-input").value.trim();
    if (!code) {
        showToast("Lütfen bir QR kodu veya manuel bölge şifresi yazın.");
        return;
    }
    handleScannedQRContent(code);
}

// 3. Process zone scan based on game rules
function processZoneScan(zoneId) {
    const zone = ZONES[zoneId];
    if (!zone) return;

    // Check if they already completed this zone
    if (gameState.completedZones[zoneId]) {
        showToast(`✅ [${zone.name}] görevini zaten başarıyla tamamladınız!`, "success");
        return;
    }

    const currentExpected = getCurrentExpectedZoneId();
    
    // Check if this is the correct zone in their sequence
    if (zoneId !== currentExpected) {
        showToast(`🔒 Yanlış Bölge! Şu an gitmeniz gereken yer: [${ZONES[currentExpected].name}]. Lütfen haritadaki ipucunu takip edin!`, "error");
        return;
    }

    // Success! Load the task
    gameState.scannedZoneId = zoneId;
    saveGameState();
    
    renderTaskScreen(zoneId);
    showToast(`🎉 [${zone.name}] alanını keşfettiniz! Göreviniz açıldı.`, "success");
}

// 4. Verify Staff Password
function verifyStaffPassword() {
    const enteredPass = document.getElementById("staff-password-input").value.trim().toUpperCase();
    const zoneId = gameState.scannedZoneId;
    
    if (!zoneId) return;
    const zone = ZONES[zoneId];

    if (!enteredPass) {
        showToast("Lütfen görevliden aldığınız parolayı girin!");
        return;
    }

    if (enteredPass !== zone.staffPassword.toUpperCase()) {
        showToast("❌ Hatalı Parola! Lütfen oradaki görevliye danışın ve tekrar deneyin.");
        return;
    }

    // SUCCESS! Solve active task
    clearInterval(activeTimer);
    
    gameState.completedZones[zoneId] = {
        timestamp: new Date().toISOString()
    };
    
    gameState.scannedZoneId = null; // Clear scanned state
    gameState.currentStepIndex += 1; // Go to next step

    // Check if fully finished
    if (gameState.currentStepIndex >= 10) {
        gameState.endTime = new Date().toISOString();
        showToast("🏆 TEBRİKLER! Bütün etapları başarıyla tamamladınız ve Beach Quest şampiyonu oldunuz!", "success");
    } else {
        const nextExpectedId = getCurrentExpectedZoneId();
        const nextZone = ZONES[nextExpectedId];
        showToast(`⭐ Görev Başarıyla Tamamlandı! Yeni rotanız: [${nextZone.name}]`, "success");
    }

    saveGameState();
    updateUI();
}

// Cancel active task view and return to dashboard
function cancelTask() {
    clearInterval(activeTimer);
    gameState.scannedZoneId = null;
    saveGameState();
    updateUI();
}

// Check for URL query parameter (?zone=...) on initial load
function checkUrlParameters() {
    const params = new URLSearchParams(window.location.search);
    const zoneParam = params.get("zone");
    
    if (zoneParam && gameState.teamName) {
        // Clear param in URL for cleaner browsing and to prevent multiple triggers
        const cleanUrl = window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
        
        processZoneScan(zoneParam);
    }
}

// --- EVENT LISTENERS ---

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initial State Loading
    loadGameState();

    // 2. Welcome Form Submission
    const startForm = document.getElementById("welcome-form");
    if (startForm) {
        startForm.addEventListener("submit", handleStartQuest);
    }

    // 3. Modals Close listeners
    document.querySelectorAll(".modal-overlay").forEach(overlay => {
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) {
                closeQRScanner();
            }
        });
    });

    document.getElementById("passport-overlay-modal").addEventListener("click", (e) => {
        if (e.target === document.getElementById("passport-overlay-modal")) {
            document.getElementById("passport-overlay-modal").classList.remove("active");
        }
    });

    // 4. Initial UI rendering
    updateUI();

    // 5. Query Parameter checks
    checkUrlParameters();
});
