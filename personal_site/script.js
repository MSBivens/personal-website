/**
 * START MENU LOGIC
 * Source of Authority: index.html
 */
function toggleStartMenu(e) {
  if (e) e.stopPropagation(); // Prevents immediate closing from body click
  const menu = document.getElementById("start-menu");
  if (menu) {
    setStartMenuOpen(menu.style.display !== "flex");
  }
}

function closeStartMenu() {
  setStartMenuOpen(false);
}

function setStartMenuOpen(open) {
  const menu = document.getElementById("start-menu");
  if (!menu) return;
  menu.style.display = open ? "flex" : "none";
  const button = document.getElementById("start-button");
  if (button) button.setAttribute("aria-expanded", String(open));
}

/**
 * SYSTEM CLOCK
 * Source of Authority: index.html
 */
function updateClock() {
  const clockElement = document.getElementById("clock");
  if (!clockElement) return;

  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  clockElement.innerText = `${hours}:${minutes} ${ampm}`;
}

/**
 * STORIES LOGIC
 * Modal behavior (tabs on Sanity pages are handled in site/blocks.js)
 */
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.style.display = "flex";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.style.display = "none";
}

/**
 * INITIALIZATION
 */
document.addEventListener("DOMContentLoaded", () => {
  // Start Clock
  if (document.getElementById("clock")) {
    setInterval(updateClock, 1000);
    updateClock();
  }
});

/* =========================================
   DECRYPTION LOGIC
   Locked files in a File grid (site/blocks.js) call attemptDecrypt(). The key lives here,
   not in Sanity, whose data anyone can read. File Properties come from Sanity too.
   ========================================= */
const SECRET_KEY = "onsyn";

function attemptDecrypt() {
  const input = document.getElementById("decrypt-input");
  if (input) input.value = "";
  const error = document.getElementById("decrypt-error");
  if (error) error.style.display = "none";
  openModal("decrypt-modal");
  setTimeout(() => input.focus(), 100);
}

function checkPassword() {
  const val = document.getElementById("decrypt-input").value.toLowerCase();

  if (val === SECRET_KEY) {
    // Redirect to the secret page
    window.location.href = "/secret";
  } else {
    const error = document.getElementById("decrypt-error");
    if (error) {
      error.style.display = "block";
      // Optional: add a classic Windows "shake" effect
      const win = document.querySelector("#decrypt-modal .prop-window");
      win.style.transform = "translateX(5px)";
      setTimeout(() => (win.style.transform = "translateX(-5px)"), 50);
      setTimeout(() => (win.style.transform = "translateX(0px)"), 100);
    }
  }
}
