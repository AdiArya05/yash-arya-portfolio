export function attachProjectPreviews() {
  const rows = document.querySelector(".folio-timeline");
  const preview = document.querySelector(".project-peek");
  const portfolio = rows?.closest("main");
  if (!portfolio || !preview) return;

  const layout = matchMedia("(min-width: 1024px)");
  const images = [...preview.querySelectorAll("img")];
  const abort = new AbortController();
  const listener = { signal: abort.signal };
  let active;
  let pointerRow;
  let focusedRow;
  let pinnedPhoto;
  let currentImage = 0;
  let version = 0;
  let frame;

  const trigger = node => node instanceof Element
    ? node.closest("a[data-project-image], button[data-photo-image]")
    : null;

  function positionPreview() {
    if (!layout.matches) return;
    const rightEdge = rows.getBoundingClientRect().right;
    const maxWidth = preview.hasAttribute("data-photo") ? 440 : 330;
    preview.style.setProperty("--preview-left", `${rightEdge + 22}px`);
    preview.style.setProperty("--preview-width", `${Math.min(maxWidth, innerWidth - rightEdge - 44)}px`);
  }

  async function show(row) {
    if (row === active) return;

    active?.removeAttribute("data-peeking");
    active = row;
    const request = ++version;
    if (!row) {
      preview.removeAttribute("data-open");
      return;
    }

    row.dataset.peeking = "";
    const nextImage = 1 - currentImage;
    const image = images[nextImage];
    const photo = row.dataset.photoImage;
    const source = photo || row.dataset.projectImage;
    if (image.getAttribute("src") !== source) image.src = source;
    try {
      await image.decode();
    } catch {
      if (request !== version) return;
      if (!image.naturalWidth) {
        image.removeAttribute("src");
        show(null);
        return;
      }
    }
    if (request !== version) return;

    preview.toggleAttribute("data-photo", Boolean(photo));
    const caption = image.nextElementSibling;
    caption.hidden = !photo;
    if (photo) {
      caption.textContent = row.getAttribute("aria-label");
      preview.style.setProperty("--photo-ratio", image.naturalWidth / image.naturalHeight);
    }
    positionPreview();
    images[currentImage].classList.remove("is-current");
    image.classList.add("is-current");
    currentImage = nextImage;
    preview.dataset.open = "";
  }

  portfolio.addEventListener("pointerover", event => {
    if (event.pointerType === "touch") return;
    const row = trigger(event.target);
    if (!row || row === trigger(event.relatedTarget)) return;
    pointerRow = row;
    show(row);
  }, listener);

  portfolio.addEventListener("pointerout", event => {
    if (event.pointerType === "touch" || !pointerRow) return;
    if (trigger(event.target) !== pointerRow || trigger(event.relatedTarget) === pointerRow) return;
    pointerRow = trigger(event.relatedTarget);
    show(pointerRow || focusedRow || pinnedPhoto);
  }, listener);

  rows.addEventListener("pointermove", event => {
    if (!active || active !== pointerRow || frame) return;
    frame = requestAnimationFrame(() => {
      frame = undefined;
      if (!active || active !== pointerRow) return;
      const bounds = active.getBoundingClientRect();
      active.style.setProperty("--project-glint", `${Math.round((event.clientX - bounds.left) / bounds.width * 100)}%`);
    });
  }, { passive: true, ...listener });

  portfolio.addEventListener("focusin", event => {
    const row = trigger(event.target);
    focusedRow = row?.matches(":focus-visible") ? row : null;
    if (focusedRow) show(focusedRow);
  }, listener);

  portfolio.addEventListener("focusout", event => {
    if (trigger(event.target) !== focusedRow) return;
    focusedRow = null;
    show(pointerRow || pinnedPhoto);
  }, listener);

  function pin(photo) {
    pinnedPhoto?.setAttribute("aria-pressed", "false");
    pinnedPhoto = pinnedPhoto === photo ? null : photo;
    pinnedPhoto?.setAttribute("aria-pressed", "true");
    show(pointerRow || focusedRow || pinnedPhoto);
  }

  document.addEventListener("click", event => {
    const row = trigger(event.target);
    if (row?.dataset.photoImage) pin(row);
    else if (pinnedPhoto) pin(null);
  }, listener);

  window.addEventListener("resize", () => {
    if (active) positionPreview();
  }, { passive: true, ...listener });

  window.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    pointerRow = focusedRow = null;
    pin(null);
  }, listener);

  return () => {
    abort.abort();
    cancelAnimationFrame(frame);
    show(null);
  };
}
