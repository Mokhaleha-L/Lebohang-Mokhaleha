document.documentElement.classList.add("js");

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Receipt: count the items and "print" it once when it scrolls into view
const receipt = document.getElementById("receipt");
if (receipt) {
  const count = receipt.querySelectorAll("ul li").length;
  const countEl = document.getElementById("item-count");
  if (countEl) countEl.textContent = count;

  const wrap = document.getElementById("receipt-wrap");
  if ("IntersectionObserver" in window && wrap) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          wrap.classList.add("printed");
          obs.disconnect();
        }
      });
    }, { threshold: 0.35 });
    io.observe(document.getElementById("skills"));
  } else if (wrap) {
    wrap.classList.add("printed");
  }
}

// Mantra modules: tabs with keyboard support
const tabs = Array.from(document.querySelectorAll('.modules [role="tab"]'));
const panel = document.getElementById("panel");

function selectTab(tab) {
  tabs.forEach((t) => {
    const active = t === tab;
    t.setAttribute("aria-selected", String(active));
    t.tabIndex = active ? 0 : -1;
  });
  panel.textContent = tab.dataset.text;
  panel.setAttribute("aria-labelledby", tab.id);
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
    if (next) {
      e.preventDefault();
      next.focus();
      selectTab(next);
    }
  });
});

if (tabs.length) selectTab(tabs[0]);
