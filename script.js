// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Nav background on scroll
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
  nav.classList.add("scrolled");
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Gallery lightbox (only real photos, not placeholders)
const items = [...document.querySelectorAll(".g-item:not(.placeholder)")];
const lb = document.querySelector(".lightbox");
const lbImg = lb.querySelector("img");
const lbCap = lb.querySelector("figcaption");
let current = 0;

function show(i) {
  current = (i + items.length) % items.length;
  const img = items[current].querySelector("img");
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCap.textContent = items[current].dataset.caption || img.alt;
}
function openLb(i) { show(i); lb.hidden = false; document.body.style.overflow = "hidden"; }
function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }

items.forEach((item, i) => item.addEventListener("click", () => openLb(i)));
lb.querySelector(".lb-close").addEventListener("click", closeLb);
lb.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
lb.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});

// ---------- Availability calendar (bookings come from bookings.js) ----------
(function () {
  const el = document.getElementById("calendar");
  if (!el || typeof BOOKINGS === "undefined") return;
  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const ranges = BOOKINGS.map((b) => [parse(b.from), parse(b.to)]);
  const isBooked = (d) => ranges.some(([a, b]) => d >= a && d <= b);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const monthsShown = () => (window.innerWidth < 700 ? 1 : 3);
  let start = new Date(today.getFullYear(), today.getMonth(), 1);
  const fmt = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  function render() {
    el.innerHTML = "";
    for (let i = 0; i < monthsShown(); i++) {
      const m = new Date(start.getFullYear(), start.getMonth() + i, 1);
      const box = document.createElement("div");
      box.className = "cal-month";
      let html = `<h3>${m.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</h3><div class="cal-grid">`;
      ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].forEach((d) => (html += `<span class="cal-dow">${d}</span>`));
      const offset = (m.getDay() + 6) % 7;
      for (let k = 0; k < offset; k++) html += "<span></span>";
      const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
      for (let d = 1; d <= days; d++) {
        const date = new Date(m.getFullYear(), m.getMonth(), d);
        const cls = ["cal-day", isBooked(date) ? "booked" : "free", date < today ? "past" : "", +date === +today ? "today" : ""].join(" ");
        html += `<span class="${cls}" title="${fmt(date)}${isBooked(date) ? " (rented)" : ""}">${d}</span>`;
      }
      box.innerHTML = html + "</div>";
      el.appendChild(box);
    }
    document.getElementById("cal-prev").disabled = start <= new Date(today.getFullYear(), today.getMonth(), 1);
  }

  // "Next available" message
  const note = document.getElementById("next-available");
  let d = new Date(today);
  for (let i = 0; i < 730 && isBooked(d); i++) d.setDate(d.getDate() + 1);
  const current = ranges.find(([a, b]) => today >= a && today <= b);
  const upcoming = ranges.filter(([a]) => a > today).sort((x, y) => x[0] - y[0])[0];
  if (current) note.textContent = `The house is currently rented. It is next available from ${fmt(d)}.`;
  else if (upcoming) note.textContent = `Available now. Already rented from ${fmt(upcoming[0])} to ${fmt(upcoming[1])}, and available again from ${fmt(new Date(upcoming[1].getFullYear(), upcoming[1].getMonth(), upcoming[1].getDate() + 1))}.`;
  else note.textContent = "Available now.";

  document.getElementById("cal-prev").addEventListener("click", () => { start = new Date(start.getFullYear(), start.getMonth() - monthsShown(), 1); const min = new Date(today.getFullYear(), today.getMonth(), 1); if (start < min) start = min; render(); });
  document.getElementById("cal-next").addEventListener("click", () => { start = new Date(start.getFullYear(), start.getMonth() + monthsShown(), 1); render(); });
  let lastN = monthsShown();
  window.addEventListener("resize", () => { if (monthsShown() !== lastN) { lastN = monthsShown(); render(); } });
  render();
})();
