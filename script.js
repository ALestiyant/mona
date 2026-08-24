// ===============================
// ATUR TANGGAL HUBUNGAN KALIAN DI SINI
// Format: Tahun, Bulan (0=Januari), Tanggal, Jam, Menit
// Contoh: 2025, 5, 15 berarti 15 Juni 2025
// ===============================
const startDate = new Date(2026, 6, 1, 0, 0, 0);

function updateCounter() {
  const now = new Date();
  let diff = Math.max(0, now - startDate);
  const second = 1000, minute = second * 60, hour = minute * 60, day = hour * 24;
  const days = Math.floor(diff / day);
  diff %= day;
  const hours = Math.floor(diff / hour);
  diff %= hour;
  const minutes = Math.floor(diff / minute);
  diff %= minute;
  const seconds = Math.floor(diff / second);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}
updateCounter();
setInterval(updateCounter, 1000);

// Tombol pesan rahasia
document.getElementById("loveBtn").addEventListener("click", () => {
  const secret = document.getElementById("secret");
  secret.classList.toggle("show");
});

// Musik — isi audio dengan file music.mp3 milik sendiri jika ingin.
const musicBtn = document.getElementById("musicBtn");
const music = document.getElementById("bgMusic");
musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.innerHTML = "❚❚ <span>Pause</span>";
    } catch (error) {
      alert("Musik belum bisa diputar. Pastikan file music.mp3 ikut ter-upload ke GitHub.");
    }
  } else {
    music.pause();
    musicBtn.innerHTML = "♫ <span>Musik romantis</span>";
  }
});

// Hati beterbangan
function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > .35 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (10 + Math.random() * 18) + "px";
  heart.style.animationDuration = (5 + Math.random() * 7) + "s";
  document.querySelector(".hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 13000);
}
setInterval(createHeart, 900);

// Reveal sederhana saat elemen masuk viewport
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: .12 });

document.querySelectorAll(".memory, .photo, .letter").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity .7s ease, transform .7s ease";
  observer.observe(el);
});
