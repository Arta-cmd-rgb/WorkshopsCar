// ======================
// Header scroll effect
// ======================
window.addEventListener("scroll", () => {
  document
    .getElementById("header")
    .classList.toggle("scrolled", window.scrollY > 50);
});

// ======================
// Hamburger toggle
// ======================
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

function closeMenu() {
  navMenu.classList.remove("show");
  hamburger.classList.remove("active");
  hamburger.setAttribute("aria-expanded", "false");
}

function toggleMenu() {
  navMenu.classList.toggle("show");
  hamburger.classList.toggle("active");
  hamburger.setAttribute(
    "aria-expanded",
    hamburger.classList.contains("active") ? "true" : "false"
  );
}

hamburger.addEventListener("click", toggleMenu);
hamburger.addEventListener("keydown", (e) => {
  if (e.key === "Enter") toggleMenu();
});

// Auto close menu saat klik link (biar rapi di HP)
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Close menu jika klik di luar area nav
document.addEventListener("click", (e) => {
  const nav = document.querySelector("nav");
  if (!nav.contains(e.target)) closeMenu();
});

// ======================
// Animate info boxes on load (simple)
// ======================
window.addEventListener("load", () => {
  document.querySelectorAll(".info-box").forEach((box, i) => {
    setTimeout(() => box.classList.add("show"), i * 180);
  });
});

// ======================
// Counter animation (hero stats)
// ======================
function animateCounters() {
  const counters = document.querySelectorAll(".stat-num");
  counters.forEach((el) => {
    const targetStr = el.getAttribute("data-count");
    const target = parseFloat(targetStr);
    const isFloat = targetStr.includes(".");
    const duration = 900;
    const start = performance.now();
    const startVal = 0;

    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const current = startVal + (target - startVal) * p;

      el.textContent = isFloat
        ? current.toFixed(1)
        : Math.floor(current).toLocaleString("id-ID");

      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

let countersPlayed = false;
const heroSection = document.getElementById("home");

const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !countersPlayed) {
        countersPlayed = true;
        animateCounters();
      }
    });
  },
  { threshold: 0.25 }
);

obs.observe(heroSection);

// ======================
// Quick Form Redirect ke booking.html
// ======================

const quickForm = document.getElementById("quickForm");

if (quickForm) {
  quickForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("qNama").value.trim();
    const mobil = document.getElementById("qMobil").value.trim();
    const layanan = document.getElementById("qLayanan").value;

    // Buat query parameter
    const params = new URLSearchParams({
      nama: nama,
      mobil: mobil,
      kategori: layanan
    });

    // Redirect ke halaman booking
    window.location.href = "index2.html?" + params.toString();
  });
}

// ======================
// Testimonials slider (simple)
// ======================
const track = document.getElementById("testiTrack");
const prevBtn = document.getElementById("testiPrev");
const nextBtn = document.getElementById("testiNext");
const dotsWrap = document.getElementById("testiDots");

function getCardsPerView() {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1100) return 2;
  return 3;
}

let testiIndex = 0;

function setupDots() {
  dotsWrap.innerHTML = "";
  const cards = Array.from(track.children);
  const perView = getCardsPerView();
  const pages = Math.ceil(cards.length / perView);

  for (let i = 0; i < pages; i++) {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === testiIndex ? " active" : "");
    dot.addEventListener("click", () => {
      testiIndex = i;
      scrollToTesti();
    });
    dotsWrap.appendChild(dot);
  }
}

function updateDots() {
  dotsWrap.querySelectorAll(".dot").forEach((d, i) => {
    d.classList.toggle("active", i === testiIndex);
  });
}

function scrollToTesti() {
  const perView = getCardsPerView();
  const card = track.children[0];
  const cardWidth = card.getBoundingClientRect().width;
  const gap = 12;
  const pageWidth = perView * cardWidth + (perView - 1) * gap;

  track.scrollTo({ left: testiIndex * pageWidth, behavior: "smooth" });
  updateDots();
}

prevBtn.addEventListener("click", () => {
  testiIndex = Math.max(0, testiIndex - 1);
  scrollToTesti();
});

nextBtn.addEventListener("click", () => {
  const cards = Array.from(track.children);
  const perView = getCardsPerView();
  const pages = Math.ceil(cards.length / perView);
  testiIndex = Math.min(pages - 1, testiIndex + 1);
  scrollToTesti();
});

window.addEventListener("resize", () => {
  testiIndex = 0;
  setupDots();
  scrollToTesti();
});

setupDots();

// ======================
// Booking logic (localStorage)
// ======================
const form = document.getElementById("formBooking");
const table = document.getElementById("bookingTable");
const successMsg = document.getElementById("successMsg");

function tampilData(){
  table.innerHTML = "";
  let data = JSON.parse(localStorage.getItem("bookingList")) || [];

  data.forEach((item, index) => {
    table.innerHTML += `
      <tr>
        <td>${item.nama}</td>
        <td>${item.mobil}</td>
        <td>${item.tanggal}</td>
        <td>${item.kategori}</td>
        <td>${item.jenisMobil}</td>
        <td>${item.waktu}</td>
        <td>${item.pembayaran}</td>
        <td><button onclick="hapusBooking(${index})">Hapus</button></td>
      </tr>
    `;
  });
}

function hapusBooking(index){
  let data = JSON.parse(localStorage.getItem("bookingList")) || [];
  data.splice(index, 1);
  localStorage.setItem("bookingList", JSON.stringify(data));
  tampilData();
}

window.hapusBooking = hapusBooking;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const booking = {
    nama: nama.value,
    mobil: mobil.value,
    tanggal: tanggal.value,
    kategori: kategori.value,
    jenisMobil: jenisMobil.value,
    waktu: waktu.value,
    pembayaran: pembayaran.value
  };

  let data = JSON.parse(localStorage.getItem("bookingList")) || [];
  data.push(booking);

  localStorage.setItem("bookingList", JSON.stringify(data));
  form.reset();

  successMsg.style.display = "block";
  setTimeout(() => successMsg.style.display = "none", 3000);

  tampilData();
});

tampilData();