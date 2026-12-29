let firstName = "";
let lastName = "";
let nights = 1;
let price = 0;
let timerInterval = null;

const formPage = document.getElementById("formPage");
const typePage = document.getElementById("typePage");
const freePage = document.getElementById("freePage");
const hotelPage = document.getElementById("hotelPage");
const summaryPage = document.getElementById("summaryPage");
const timerPage = document.getElementById("timerPage");

const pages = [formPage, typePage, freePage, hotelPage, summaryPage, timerPage].filter(Boolean);

function showPage(target) {
    pages.forEach((page) => page.classList.add("hidden"));
    if (target) target.classList.remove("hidden");
}

showPage(formPage);

const menuToggle = document.getElementById("menuToggle");
const navbarDefault = document.getElementById("navbar-default");
if (menuToggle && navbarDefault) {
    menuToggle.addEventListener("click", () => {
        const isHidden = navbarDefault.classList.toggle("hidden");
        menuToggle.setAttribute("aria-expanded", String(!isHidden));
    });
}

function goNext() {
    const f = document.getElementById("first").value.trim();
    const l = document.getElementById("last").value.trim();
    const errorEl = document.getElementById("error");

    if (f === "" || l === "") {
        errorEl.textContent = "Input your names";
        return;
    }
    if (f.length < 3 || l.length < 3) {
        errorEl.textContent = "Names must be at least 3 characters";
        return;
    }
    if (!/^[a-zA-Z]+$/.test(f) || !/^[a-zA-Z]+$/.test(l)) {
        errorEl.textContent = "Names must contain only letters";
        return;
    }

    errorEl.textContent = "";
    firstName = f;
    lastName = l;

    document.getElementById("user").textContent = `${firstName} ${lastName}`;
    showPage(typePage);
}

function freeAcc() {
    document.getElementById("freeText").textContent =
        `Dear ${firstName}, free room will be assigned soon.`;
    showPage(freePage);
}

function backType() {
    showPage(typePage);
}

function hotelAcc() {
    document.getElementById("bookingStatus").textContent = "";
    updateSummary();
    showPage(hotelPage);
}

function updateSummary() {
    const select = document.getElementById("roomType");
    const rate = Number(select.selectedOptions[0].dataset.rate);
    const n = Math.max(1, Number(document.getElementById("nights").value) || 1);
    const total = rate * n;

    document.getElementById("summaryGuest").textContent =
        firstName && lastName ? `${firstName} ${lastName}` : "-";
    document.getElementById("summaryTotal").textContent = `₦${total.toLocaleString()}`;
}

function confirmBooking() {
    const select = document.getElementById("roomType");
    const roomName = select.value;
    const rate = Number(select.selectedOptions[0].dataset.rate);
    const n = Number(document.getElementById("nights").value);

    if (!Number.isFinite(n) || n <= 0) {
        document.getElementById("bookingStatus").textContent = "Enter a valid number of nights.";
        return;
    }

    nights = Math.floor(n);
    price = nights * rate;

    document.getElementById("summaryText").textContent =
        `${firstName} ${lastName} — ${roomName} room for ${nights} night${nights > 1 ? "s" : ""} = ₦${price.toLocaleString()}`;
    showPage(summaryPage);
}

function backHotel() {
    showPage(hotelPage);
}

function startTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    showPage(timerPage);

    const future = Date.now() + nights * 24 * 60 * 60 * 1000;
    const timerEl = document.getElementById("timer");

    function tick() {
        const diff = future - Date.now();
        if (diff <= 0) {
            timerEl.textContent = "Booking Ended";
            clearInterval(timerInterval);
            timerInterval = null;
            return;
        }

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        timerEl.textContent = `Your reservation expires in ${d}d ${h}h ${m}m ${s}s`;
    }

    tick();
    timerInterval = setInterval(tick, 1000);
}