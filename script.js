
// ===================================
// GUESTEASE - MAIN APPLICATION
// ===================================

// 1. GET HTML ELEMENTS

const guestForm = document.getElementById("guestForm");
const guestTable = document.getElementById("guestTable");
const requestForm = document.getElementById("requestForm");
const requestList = document.getElementById("requestList");

const phraseSelect = document.getElementById("phraseSelect");
const languageSelect = document.getElementById("languageSelect");
const translateButton = document.getElementById("translateButton");
const translatedText = document.getElementById("translatedText");
const copyButton = document.getElementById("copyButton");

// 2. SAVE AND LOAD DATA

let guests = JSON.parse(localStorage.getItem("ge_guests")) || [];
let requests = JSON.parse(localStorage.getItem("ge_requests")) || [];

function saveData() {
    localStorage.setItem("ge_guests", JSON.stringify(guests));
    localStorage.setItem("ge_requests", JSON.stringify(requests));
}

// 3. TODAY'S DATE

document.getElementById("today").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

// 4. MULTILINGUAL PHRASEBOOK

const phrasebook = {
    welcome: {
        en: "Welcome to our guest house.",
        ta: "எங்கள் விருந்தினர் மாளிகைக்கு உங்களை வரவேற்கிறோம்.",
        hi: "हमारे गेस्ट हाउस में आपका स्वागत है।",
        fr: "Bienvenue dans notre maison d'hôtes.",
        es: "Bienvenido a nuestra casa de huéspedes."
    },

    room: {
        en: "Your room is ready.",
        ta: "உங்கள் அறை தயாராக உள்ளது.",
        hi: "आपका कमरा तैयार है।",
        fr: "Votre chambre est prête.",
        es: "Su habitación está lista."
    },

    water: {
        en: "Would you like drinking water?",
        ta: "உங்களுக்கு குடிநீர் வேண்டுமா?",
        hi: "क्या आपको पीने का पानी चाहिए?",
        fr: "Voulez-vous de l'eau potable ?",
        es: "¿Desea agua potable?"
    },

    food: {
        en: "Would you like food?",
        ta: "உங்களுக்கு உணவு வேண்டுமா?",
        hi: "क्या आप खाना चाहेंगे?",
        fr: "Voulez-vous quelque chose à manger ?",
        es: "¿Le gustaría comer algo?"
    },

    help: {
        en: "How can I help you?",
        ta: "நான் உங்களுக்கு எப்படி உதவ முடியும்?",
        hi: "मैं आपकी कैसे मदद कर सकता हूँ?",
        fr: "Comment puis-je vous aider ?",
        es: "¿Cómo puedo ayudarle?"
    },

    wifi: {
        en: "Here is the Wi-Fi password.",
        ta: "இதோ Wi-Fi கடவுச்சொல்.",
        hi: "यह वाई-फाई पासवर्ड है।",
        fr: "Voici le mot de passe Wi-Fi.",
        es: "Aquí está la contraseña del Wi-Fi."
    },

    checkout: {
        en: "Check-out time is 11 AM.",
        ta: "வெளியேறும் நேரம் காலை 11 மணி.",
        hi: "चेक-आउट का समय सुबह 11 बजे है।",
        fr: "L'heure de départ est 11 heures.",
        es: "La hora de salida es a las 11 de la mañana."
    },

    thanks: {
        en: "Thank you for staying with us.",
        ta: "எங்களுடன் தங்கியதற்கு நன்றி.",
        hi: "हमारे यहाँ ठहरने के लिए धन्यवाद।",
        fr: "Merci d'avoir séjourné chez nous.",
        es: "Gracias por hospedarse con nosotros."
    }
};

// 5. TRANSLATE PHRASES

function translatePhrase() {
    const phrase = phraseSelect.value;
    const language = languageSelect.value;

    translatedText.textContent =
        phrasebook[phrase][language];
}

translateButton.addEventListener("click", translatePhrase);

phraseSelect.addEventListener("change", translatePhrase);
languageSelect.addEventListener("change", translatePhrase);

// 6. COPY TRANSLATED TEXT

copyButton.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(
            translatedText.textContent
        );

        copyButton.textContent = "Copied!";

        setTimeout(() => {
            copyButton.textContent = "Copy Translation";
        }, 1500);

    } catch {
        alert("Copy is unavailable. Please select and copy the text.");
    }
});

// 7. ADD NEW GUEST

guestForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const room = document.getElementById("roomNumber").value.trim();
    const language = document.getElementById("guestLanguage").value;

    if (!name || !room) return;

    const duplicateRoom = guests.some(
        guest => guest.room.toLowerCase() === room.toLowerCase()
            && guest.status === "Checked In"
    );

    if (duplicateRoom) {
        alert("This room already has a checked-in guest.");
        return;
    }

    guests.push({
        id: Date.now() + Math.random(),
        name,
        room,
        language,
        status: "Checked In"
    });

    saveData();
    displayGuests();
    guestForm.reset();
});

// 8. DISPLAY GUESTS

function displayGuests() {
    guestTable.innerHTML = "";

    guests.forEach(guest => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = guest.name;

        const roomCell = document.createElement("td");
        roomCell.textContent = guest.room;

        const languageCell = document.createElement("td");
        languageCell.textContent = guest.language;

        const statusCell = document.createElement("td");
        const status = document.createElement("span");

        status.className = guest.status === "Checked In"
            ? "status"
            : "status checkout";

        status.textContent = guest.status;
        statusCell.appendChild(status);

        const actionCell = document.createElement("td");

        const toggleButton = document.createElement("button");

        toggleButton.className = "check-btn";
        toggleButton.textContent =
            guest.status === "Checked In" ? "Check Out" : "Check In";

        toggleButton.addEventListener("click", () => {
            guest.status = guest.status === "Checked In"
                ? "Checked Out"
                : "Checked In";

            saveData();
            displayGuests();
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            if (confirm("Delete this guest record?")) {
                guests = guests.filter(g => g.id !== guest.id);
                saveData();
                displayGuests();
            }
        });

        actionCell.append(toggleButton, deleteButton);

        row.append(
            nameCell,
            roomCell,
            languageCell,
            statusCell,
            actionCell
        );

        guestTable.appendChild(row);
    });

    updateDashboard();
}

// 9. ADD GUEST REQUEST

requestForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const guestName =
        document.getElementById("requestGuest").value.trim();

    const type = document.getElementById("requestType").value;

    if (!guestName) return;

    requests.push({
        id: Date.now() + Math.random(),
        guestName,
        type,
        completed: false
    });

    saveData();
    displayRequests();
    requestForm.reset();
});

// 10. DISPLAY REQUESTS

function displayRequests() {
    requestList.innerHTML = "";

    requests.forEach(request => {
        const card = document.createElement("div");
        card.className = "request-card";

        const details = document.createElement("div");

        const title = document.createElement("p");
        title.textContent = request.type;

        const subtitle = document.createElement("small");
        subtitle.textContent =
            "Guest: " + request.guestName + " | " +
            (request.completed ? "Completed" : "Pending");

        details.append(title, subtitle);

        const button = document.createElement("button");

        button.textContent = request.completed
            ? "Reopen"
            : "Complete";

        button.className = request.completed
            ? "request-done"
            : "";

        button.addEventListener("click", () => {
            request.completed = !request.completed;
            saveData();
            displayRequests();
        });

        card.append(details, button);
        requestList.appendChild(card);
    });

    updateDashboard();
}

// 11. UPDATE DASHBOARD

function updateDashboard() {
    document.getElementById("totalGuests").textContent =
        guests.length;

    document.getElementById("checkedGuests").textContent =
        guests.filter(g => g.status === "Checked In").length;

    document.getElementById("pendingRequests").textContent =
        requests.filter(r => !r.completed).length;
}

// 12. START APPLICATION

translatePhrase();
displayGuests();
displayRequests();
