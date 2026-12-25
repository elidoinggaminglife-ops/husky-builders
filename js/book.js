// The book: 0 = closed cover, then one number per open spread.
const PAGES = ["Turn the page", "Welcome", "Build", "Learn", "Partner", "Services"];
const LAST = PAGES.length - 1;
let page = 0;

const all = (selector) => document.querySelectorAll(selector);

function showPage(n) {
  page = Math.max(0, Math.min(LAST, n));
  const open = page > 0 ? "yes" : "no";
  document.querySelector(".stage").dataset.open = open;
  document.querySelector(".book").dataset.open = open;

  // Leaves .l0 to .l4: everything before the current page is turned over.
  for (let i = 0; i < LAST; i++) {
    document.querySelector(".l" + i).dataset.turned = page > i ? "yes" : "no";
  }
  all(".tab").forEach((tab) => {
    tab.dataset.on = Number(tab.dataset.go) === page ? "yes" : "no";
  });
  // Only the page you can see is reachable with the Tab key.
  all("[data-page]").forEach((el) => {
    el.tabIndex = Number(el.dataset.page) === page ? 0 : -1;
  });
  document.querySelector('[aria-label="Previous page"]').disabled = page === 0;
  document.querySelector('[aria-label="Next page"]').disabled = page === LAST;
  document.getElementById("page-name").textContent = PAGES[page];
}

all("[data-go]").forEach((button) => {
  button.addEventListener("click", () => {
    const go = button.dataset.go;
    showPage(go === "next" ? page + 1 : go === "prev" ? page - 1 : Number(go));
  });
});

// Swipe left or right on a phone.
const area = document.getElementById("book-area");
let startX = 0;
let startY = 0;
area.addEventListener(
  "touchstart",
  (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  },
  { passive: true },
);
area.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - startX;
  const dy = e.changedTouches[0].clientY - startY;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) showPage(page + (dx < 0 ? 1 : -1));
});

// "Do you have land?": 1 = still looking, 2 = about to buy, 3 = owns it.
function showLand(step) {
  all(".pick").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.land === step)));
  // The answer is drawn as a lot: dotted line, dashed line, then a solid line with a flag.
  document.querySelector(".lot").dataset.land = step;
  all("[data-answer]").forEach((a) => {
    a.hidden = a.dataset.answer !== step;
  });
  all("[data-step]").forEach((s) => {
    s.dataset.on = s.dataset.step === step ? "yes" : "no";
  });
  document.querySelector(".track").style.setProperty("--step", step);
}
all(".pick").forEach((b) => b.addEventListener("click", () => showLand(b.dataset.land)));

showPage(0);
showLand("2");
