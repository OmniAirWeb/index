const GOOGLE_DRIVE_URL = "https://drive.google.com/file/d/1Q-cHpZbbk7Fs9Mcu_OjLVQLHGr092otQ/view?usp=sharing";

const DEFAULT_ACCENT = "#E11D48";
const ACCENT_KEY = "omniair-accent";

document.querySelectorAll("[data-download]").forEach((link) => {
  link.href = GOOGLE_DRIVE_URL;
  link.target = "_blank";
  link.rel = "noopener";
});

function normalizeHex(value) {
  return /^#[0-9a-f]{6}$/i.test(String(value)) ? String(value).toUpperCase() : null;
}

function hexToRgb(hex) {
  const value = normalizeHex(hex) || DEFAULT_ACCENT;
  return {
    r: parseInt(value.slice(1, 3), 16),
    g: parseInt(value.slice(3, 5), 16),
    b: parseInt(value.slice(5, 7), 16),
  };
}

function channelLuminance(channel) {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const rgb = hexToRgb(hex);
  return 0.2126 * channelLuminance(rgb.r) + 0.7152 * channelLuminance(rgb.g) + 0.0722 * channelLuminance(rgb.b);
}

function contrast(first, second) {
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function mix(hex, target, amount) {
  const a = hexToRgb(hex);
  const b = hexToRgb(target);
  const channel = (from, to) => Math.round(from + (to - from) * amount).toString(16).padStart(2, "0");
  return `#${channel(a.r, b.r)}${channel(a.g, b.g)}${channel(a.b, b.b)}`.toUpperCase();
}

// Акцент хранится только в браузере пользователя, на сервер ничего не уходит.
function applyAccent(value, persist) {
  const accent = normalizeHex(value) || DEFAULT_ACCENT;
  const rgb = hexToRgb(accent);
  const ink = contrast(accent, "#FFFFFF") >= contrast(accent, "#000000") ? "#FFFFFF" : "#000000";
  const hover = ink === "#FFFFFF" ? mix(accent, "#000000", 0.14) : mix(accent, "#FFFFFF", 0.12);
  const root = document.documentElement;

  root.style.setProperty("--accent", accent);
  root.style.setProperty("--accent-hover", hover);
  root.style.setProperty("--accent-soft", `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.14)`);
  root.style.setProperty("--accent-ink", ink);

  document.querySelectorAll("[data-accent-input]").forEach((input) => {
    input.value = accent.toLowerCase();
  });
  document.querySelectorAll("[data-accent-value]").forEach((label) => {
    label.textContent = accent;
  });
  document.querySelectorAll("[data-accent-preset]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.accentPreset.toUpperCase() === accent));
  });

  if (persist) {
    try {
      localStorage.setItem(ACCENT_KEY, accent);
    } catch {
      // Настройка остаётся рабочей в текущей сессии.
    }
  }
}

function initAccent() {
  let saved = DEFAULT_ACCENT;
  try {
    saved = localStorage.getItem(ACCENT_KEY) || DEFAULT_ACCENT;
  } catch {
    saved = DEFAULT_ACCENT;
  }

  applyAccent(saved, false);

  document.querySelectorAll("[data-accent-input]").forEach((input) => {
    input.addEventListener("input", () => applyAccent(input.value, true));
  });
  document.querySelectorAll("[data-accent-preset]").forEach((button) => {
    button.addEventListener("click", () => applyAccent(button.dataset.accentPreset, true));
  });
  document.querySelectorAll("[data-accent-reset]").forEach((button) => {
    button.addEventListener("click", () => applyAccent(DEFAULT_ACCENT, true));
  });
}

initAccent();

const modal = document.querySelector("[data-shot-modal]");

if (modal) {
  const dialog = modal.querySelector(".modal-dialog");
  const openers = document.querySelectorAll("[data-shot-open]");
  let lastFocused = null;

  function focusableItems() {
    return [...modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
  }

  function openModal(trigger) {
    lastFocused = trigger || document.activeElement;
    modal.hidden = false;
    document.body.classList.add("has-modal");
    dialog.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("has-modal");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  openers.forEach((button) => button.addEventListener("click", () => openModal(button)));
  modal.querySelectorAll("[data-shot-close]").forEach((button) => button.addEventListener("click", closeModal));

  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.classList.contains("modal-scrim")) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== "Tab") return;

    const items = focusableItems();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}
