// Init scroll animations
AOS.init({
    duration: 900,
    once: true
});

// Scroll To Top
let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "flex";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.onclick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
};

// Countdown — target: Oct 15, 2026, 06:00 AM
const targetDate = new Date("October 15, 2026 06:00:00").getTime();

const countdownTimer = setInterval(function () {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        clearInterval(countdownTimer);
        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = String(days).padStart(2, "0");
    document.getElementById("hours").innerHTML = String(hours).padStart(2, "0");
    document.getElementById("minutes").innerHTML = String(minutes).padStart(2, "0");
    document.getElementById("seconds").innerHTML = String(seconds).padStart(2, "0");
}, 1000);

// Loader
window.addEventListener("load", function () {
    setTimeout(function () {
        const loader = document.getElementById("loader");
        loader.style.opacity = "0";
        setTimeout(function () {
            loader.style.display = "none";
        }, 600);
    }, 1000);
});

// Copy UPI ID
function copyUPI() {
    let upi = document.getElementById("upiId").innerText;
    navigator.clipboard.writeText(upi).then(() => {
        alert("UPI ID कॉपी हो गई: " + upi);
    });
}

// WhatsApp Share
function shareWhatsApp() {
    let url = "https://yourwebsite.com";
    let text = "🚩 राष्ट्रीय स्वयंसेवक संघ - वंचनाचार यात्रा\n\n" +
        "इंदौर ➜ महेश्वर\n\n" +
        "ऑनलाइन पंजीकरण करें:\n" + url;

    window.open("https://chat.whatsapp.com/FjkI5EUsIU3FUwbYcd0qpE?s=cl&p=a&ilr=1" + encodeURIComponent(text), "_blank");
}

// Dark Mode Toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const icon = themeBtn.querySelector("i");
    if (document.body.classList.contains("dark-mode")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
});
