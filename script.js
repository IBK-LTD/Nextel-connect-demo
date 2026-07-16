const recentEarnings = [
  {
    name: "David Johnson",
    action: "just earned ₦699 from a 3-minute brand call.",
    img: "https://i.pravatar.cc/100?img=12"
  },

  {
    name: "Aisha Bello",
    action: "received ₦50 from an SMS campaign.",
    img: "https://i.pravatar.cc/100?img=32"
  },

  {
    name: "Michael Okafor",
    action: "earned ₦14,000 from a successful referral.",
    img: "https://i.pravatar.cc/100?img=15"
  },

  {
    name: "Grace Williams",
    action: "just activated a Royal eSIM membership.",
    img: "https://i.pravatar.cc/100?img=41"
  },

  {
    name: "Daniel Ibrahim",
    action: "earned ₦2,330 after a 10-minute verified brand call.",
    img: "https://i.pravatar.cc/100?img=67"
  },

  {
    name: "Esther James",
    action: "received ₦45 from a brand SMS campaign.",
    img: "https://i.pravatar.cc/100?img=24"
  },

  {
    name: "Samuel Adeyemi",
    action: "just earned ₦14,000 from referring a new member.",
    img: "https://i.pravatar.cc/100?img=8"
  }
];

let popupIndex = 0;

function showEarningPopup() {

    const popup = document.getElementById("earning-popup");
    const avatar = document.getElementById("popup-avatar");
    const nameEl = document.getElementById("popup-name");
    const actionEl = document.getElementById("popup-action");

    if (!popup) return;

    const data = recentEarnings[popupIndex];

    avatar.src = data.img;
    nameEl.textContent = data.name;
    actionEl.textContent = data.action;

    popup.classList.add("show");

    setTimeout(() => {
        popup.classList.remove("show");
    }, 3500);

    popupIndex = (popupIndex + 1) % recentEarnings.length;
}

document.addEventListener("DOMContentLoaded", () => {

    showEarningPopup();

    setInterval(showEarningPopup, 6000);

});


const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  mainNav.classList.toggle("active");
});

// Close menu after clicking a nav link (mobile)
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    mainNav.classList.remove("active");
  });
});