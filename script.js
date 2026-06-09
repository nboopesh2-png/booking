function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window._toast);
  window._toast = setTimeout(() => t.classList.remove("show"), 2600);
}

function searchTrip() {
  const f = document.getElementById("from").value.trim() || "Puducherry";
  const to = document.getElementById("to").value.trim() || "your destination";
  const d = document.getElementById("date").value;
  const p = document.getElementById("passengers").value;
  const b = document.getElementById("busType").value;

  showToast(`Searching ${b} from ${f} to ${to}${d ? " on " + d : ""} for ${p} passenger(s).`);
}

document.querySelectorAll("nav a").forEach(a => {
  a.addEventListener("click", e => {
    const id = a.getAttribute("href");
    if (id.startsWith("#")) {
      e.preventDefault();
      document.querySelector(id).scrollIntoView({ behavior: "smooth" });
    }
  });
});