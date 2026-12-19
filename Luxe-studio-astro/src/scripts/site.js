// Mobile menu
const menu = document.querySelector("[data-menu]");
document.querySelector("[data-menu-open]")?.addEventListener("click", () => menu.showModal());
menu?.querySelectorAll("[data-menu-close], a").forEach((el) => el.addEventListener("click", () => menu.close()));

// Sticky button on phones, once the top of the page has scrolled away
const sticky = document.querySelector("[data-sticky-cta]");
if (sticky) {
  const update = () => sticky.classList.toggle("is-visible", window.scrollY > 520);
  addEventListener("scroll", update, { passive: true });
  update();
}

// Lightbox
const box = document.querySelector("[data-lightbox-dialog]");
if (box) {
  const links = [...document.querySelectorAll("[data-lightbox]")];
  const img = box.querySelector("[data-lightbox-img]");
  const count = box.querySelector("[data-lightbox-count]");
  let at = 0;
  const show = (i) => {
    at = (i + links.length) % links.length;
    img.src = links[at].href;
    img.alt = links[at].dataset.alt;
    count.textContent = `${at + 1} of ${links.length}`;
  };
  links.forEach((link, i) =>
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      show(i);
      box.showModal();
    }),
  );
  box.querySelector("[data-lightbox-close]").addEventListener("click", () => box.close());
  box.querySelectorAll("[data-lightbox-step]").forEach((b) => b.addEventListener("click", () => show(at + Number(b.dataset.lightboxStep))));
  box.addEventListener("click", (e) => e.target === box && box.close());
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(at + 1);
    if (e.key === "ArrowLeft") show(at - 1);
  });
  let startX = null;
  box.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
  box.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 48) show(at + (dx < 0 ? 1 : -1));
  });
}

// Inquiry form: send in the background and keep what was typed if it fails
const form = document.querySelector("[data-inquiry]");
if (form) {
  const button = form.querySelector("[type=submit]");
  const alert = form.querySelector("[data-form-error]");
  if (new URLSearchParams(location.search).has("error")) alert.hidden = false;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    alert.hidden = true;
    button.setAttribute("aria-busy", "true");
    button.disabled = true;
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.message);
      window.dataLayer?.push({ event: "inquiry_sent" });
      location.assign("/thank-you/");
    } catch {
      alert.hidden = false;
      alert.focus();
      button.removeAttribute("aria-busy");
      button.disabled = false;
    }
  });
}

// Moving photo ribbon
document.querySelectorAll("[data-ribbon]").forEach((ribbon) => {
  const toggle = ribbon.querySelector("[data-ribbon-toggle]");
  toggle.addEventListener("click", () => {
    const paused = ribbon.classList.toggle("is-paused");
    toggle.setAttribute("aria-pressed", paused);
    toggle.textContent = paused ? "Play photos" : "Pause photos";
  });
});

// Wedding film: designed cover, then the native controls once it is playing
document.querySelectorAll("[data-film]").forEach((film) => {
  const video = film.querySelector("video");
  const cover = film.querySelector("[data-film-play]");
  video.controls = false;
  cover.hidden = false;
  cover.addEventListener("click", () => {
    cover.hidden = true;
    video.controls = true;
    video.focus();
    video.play().catch(() => {});
  });
  video.addEventListener("ended", () => {
    video.load();
    video.controls = false;
    cover.hidden = false;
  });
});
