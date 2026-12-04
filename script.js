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

const app = document.querySelector("[data-app]");

if (app) {
  const playBtn = app.querySelector("[data-play]");
  const stopBtn = app.querySelector("[data-stop]");
  const prevBtn = app.querySelector("[data-prev]");
  const nextBtn = app.querySelector("[data-next]");
  const micBtn = app.querySelector("[data-mic]");
  const micLabel = app.querySelector("[data-mic-label]");
  const statusText = app.querySelector("[data-status-text]");
  const trackEl = app.querySelector("[data-track]");
  const trackSub = app.querySelector("[data-track-sub]");
  const progressEl = app.querySelector("[data-seek]");
  const timeCurrent = app.querySelector("[data-time-current]");
  const timeTotal = app.querySelector("[data-time-total]");
  const trackList = app.querySelector("[data-tracks]");
  const trackCount = app.querySelector("[data-playlist-count]");
  const emptyPlaylist = app.querySelector("[data-empty-playlist]");
  const emptySearch = app.querySelector("[data-empty-search]");
  const searchInput = app.querySelector("[data-search]");
  const fileInput = app.querySelector("[data-file-input]");
  const folderInput = app.querySelector("[data-folder-input]");
  const addFilesBtn = app.querySelector("[data-add-files]");
  const addFolderBtn = app.querySelector("[data-add-folder]");
  const clearBtn = app.querySelector("[data-clear]");
  const emptyAddBtn = app.querySelector("[data-empty-add]");
  const ytBtn = app.querySelector("[data-yt]");
  const ytRow = app.querySelector("[data-yt-row]");
  const ytInput = app.querySelector("[data-yt-input]");
  const ytAdd = app.querySelector("[data-yt-add]");
  const vkForm = app.querySelector("[data-vk]");
  const gainInput = app.querySelector('[data-range="gain"]');
  const gainLabel = app.querySelector("[data-gain]");
  const duckInput = app.querySelector('[data-range="duck"]');
  const duckLabel = app.querySelector("[data-duck]");
  const airInput = app.querySelector('[data-range="air"]');
  const airLabel = app.querySelector("[data-air-level]");
  const monitorInput = app.querySelector('[data-range="monitor"]');
  const monitorLabel = app.querySelector("[data-mon-level]");
  const crossfadeInput = app.querySelector("[data-crossfade]");
  const crossfadeLabel = app.querySelector("[data-crossfade-out]");
  const airPill = app.querySelector("[data-air-pill]");
  const airForm = app.querySelector("[data-air-form]");
  const airServer = app.querySelector("[data-air-server]");
  const airPass = app.querySelector("[data-air-pass]");
  const airShow = app.querySelector("[data-air-show]");
  const airSubmit = app.querySelector("[data-air-submit]");
  const airError = app.querySelector("[data-air-error]");
  const planForm = app.querySelector("[data-plan-form]");
  const planTime = app.querySelector("[data-plan-time]");
  const planName = app.querySelector("[data-plan-name]");
  const planList = app.querySelector("[data-plan-list]");
  const planEmpty = app.querySelector("[data-plan-empty]");
  const logList = app.querySelector("[data-log-list]");
  const logEmpty = app.querySelector("[data-log-empty]");
  const logSearch = app.querySelector("[data-log-search]");
  const pads = [...app.querySelectorAll("[data-pad]")];
  const padTimers = new Map();

  const clock = {
    h: app.querySelector("[data-clock-h]"),
    m: app.querySelector("[data-clock-m]"),
    s: app.querySelector("[data-clock-s]"),
  };

  const leds = {
    l: app.querySelector('[data-meter="l"] .led-cells'),
    r: app.querySelector('[data-meter="r"] .led-cells'),
    mic: app.querySelector('[data-meter="mic"] .led-cells'),
  };

  const LED_COUNT = 24;
  const GREEN_UP_TO = 16;
  const YELLOW_UP_TO = 21;
  const DEMO_SPEED = 8;
  const TICK_MS = 200;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pad2 = (value) => String(value).padStart(2, "0");
  const jitter = () => (reduceMotion.matches ? 0 : (Math.random() - 0.5) * 0.12);

  Object.values(leds).forEach((holder) => {
    for (let index = 0; index < LED_COUNT; index += 1) {
      const cell = document.createElement("span");
      cell.className = "led";
      cell.dataset.zone = index < GREEN_UP_TO ? "g" : index < YELLOW_UP_TO ? "y" : "r";
      holder.appendChild(cell);
    }
  });

  let playing = false;
  let onAir = false;
  let micOn = false;
  let airSeconds = 0;
  let clockTenths = 0;
  let trackElapsed = 0;
  let trackDuration = 222;
  let tickTimer = null;
  let logFilter = "all";
  let planEvents = [];

  function parseDur(text) {
    const [minutes, seconds] = String(text).split(":").map(Number);
    return Number.isFinite(minutes) && Number.isFinite(seconds) ? minutes * 60 + seconds : 0;
  }

  function formatTime(value) {
    const total = Math.max(0, Math.round(value));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    return hours > 0 ? `${hours}:${pad2(minutes)}:${pad2(seconds)}` : `${pad2(minutes)}:${pad2(seconds)}`;
  }

  function formatClock(date) {
    return `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
  }

  function trackButtons() {
    return [...trackList.querySelectorAll("[data-track-item]")];
  }

  function flag(name) {
    return app.querySelector(`[data-flag="${name}"]`).getAttribute("aria-checked") === "true";
  }

  function renderClock() {
    clock.h.textContent = pad2(Math.floor(airSeconds / 3600));
    clock.m.textContent = pad2(Math.floor((airSeconds % 3600) / 60));
    clock.s.textContent = pad2(airSeconds % 60);
  }

  function renderProgress() {
    const percent = trackDuration > 0 ? (trackElapsed / trackDuration) * 100 : 0;
    const safePercent = Math.min(100, Math.max(0, percent));
    progressEl.max = String(Math.max(1, trackDuration));
    progressEl.value = String(Math.min(trackDuration, Math.round(trackElapsed)));
    progressEl.style.setProperty("--seek", `${safePercent.toFixed(1)}%`);
    progressEl.disabled = trackDuration <= 0;
    timeCurrent.textContent = formatTime(trackElapsed);
    timeTotal.textContent = trackDuration > 0 ? formatTime(trackDuration) : "00:00";
  }

  function setLevel(channel, value) {
    const holder = leds[channel];
    if (!holder) return;
    const lit = Math.round(Math.min(1, Math.max(0, value)) * LED_COUNT);
    const cells = holder.children;
    for (let index = 0; index < cells.length; index += 1) {
      cells[index].classList.toggle("on", index < lit);
    }
  }

  function renderLevels() {
    const hotPads = app.querySelectorAll(".pad.is-hot").length;
    const surge = hotPads > 0 ? 0.14 + hotPads * 0.03 : 0;
    const air = Number(airInput.value) / 100;
    const duck = micOn ? 1 - (Number(duckInput.value) / 100) * 0.7 : 1;

    const hasTrack = trackButtons().some((button) => button.classList.contains("is-active"));
    if (playing && (hasTrack || hotPads > 0)) {
      setLevel("l", Math.min(1, (0.58 * air + surge) * duck + jitter()));
      setLevel("r", Math.min(1, (0.55 * air + surge) * duck + jitter()));
    } else {
      setLevel("l", 0.02);
      setLevel("r", 0.02);
    }

    setLevel("mic", micOn ? Math.min(1, 0.6 * (Number(gainInput.value) / 100) + jitter() * 2) : 0.02);
  }

  function renderState() {
    app.classList.toggle("is-live", onAir);
    statusText.textContent = onAir ? "В ЭФИРЕ" : "ЛОКАЛЬНО";
    playBtn.setAttribute("aria-pressed", String(playing));
    playBtn.setAttribute("aria-label", playing ? "Поставить воспроизведение на паузу" : "Включить воспроизведение");
    airPill.textContent = onAir ? "В эфире" : "Канал свободен";
    airPill.classList.toggle("is-live", onAir);
    airSubmit.textContent = onAir ? "Остановить трансляцию" : "Начать трансляцию";
  }

  function renderPlaylist() {
    const buttons = trackButtons();
    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;

    trackCount.textContent = `(${buttons.length})`;
    buttons.forEach((button) => {
      const match = !query || button.dataset.name.toLowerCase().includes(query);
      button.parentElement.hidden = !match;
      if (match) visible += 1;
    });

    emptyPlaylist.hidden = buttons.length > 0;
    emptySearch.hidden = !(buttons.length > 0 && visible === 0);
  }

  function setSource(name, log) {
    app.querySelectorAll(".source-btn").forEach((button) => {
      const active = button.dataset.source === name;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (name === "Плейлист") {
      const current = trackButtons().find((button) => button.classList.contains("is-active"));
      trackEl.textContent = current ? current.dataset.name : "Нет активного трека";
    } else if (name === "Яндекс Музыка") {
      trackEl.textContent = "Яндекс Музыка: волна";
    } else if (name === "Spotify") {
      trackEl.textContent = "Spotify: Discover Weekly";
    } else {
      trackEl.textContent = "Захват звука браузера";
    }

    trackSub.textContent = `${name} · MP3 · 128 kbps`;
    if (log) addLog("info", `Источник переключён: ${name}`);
  }

  function selectTrack(button) {
    trackButtons().forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    trackEl.textContent = button.dataset.name;
    trackDuration = parseDur(button.dataset.dur) || 180;
    trackElapsed = 0;
    setSource("Плейлист", false);
    trackEl.textContent = button.dataset.name;
    renderProgress();
  }

  function stepTrack(step, manual = true) {
    const list = trackButtons().filter((button) => !button.parentElement.hidden);
    if (!list.length) return;
    const current = list.findIndex((button) => button.classList.contains("is-active"));
    let nextIndex;

    if (flag("shuffle") && list.length > 1) {
      do {
        nextIndex = Math.floor(Math.random() * list.length);
      } while (nextIndex === current);
    } else {
      nextIndex = current + step;
      if (nextIndex >= list.length) {
        if (!manual && !flag("repeat")) {
          playing = false;
          trackElapsed = trackDuration;
          renderProgress();
          renderState();
          renderLevels();
          return;
        }
        nextIndex = 0;
      }
      if (nextIndex < 0) nextIndex = list.length - 1;
    }

    selectTrack(list[nextIndex]);
  }

  function addTrack(name, duration) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "track";
    button.dataset.trackItem = "";
    button.dataset.name = name;
    button.dataset.dur = duration;
    button.setAttribute("aria-pressed", "false");

    const number = document.createElement("span");
    number.className = "track-num mono";
    number.textContent = pad2(trackButtons().length + 1);
    const label = document.createElement("span");
    label.className = "track-name";
    label.textContent = name;
    const length = document.createElement("span");
    length.className = "track-dur mono";
    length.textContent = duration;

    button.append(number, label, length);
    const item = document.createElement("li");
    item.appendChild(button);
    trackList.appendChild(item);

    searchInput.value = "";
    renderPlaylist();
    if (!trackList.querySelector(".track.is-active")) selectTrack(button);
    return button;
  }

  function deactivatePad(pad) {
    clearTimeout(padTimers.get(pad));
    padTimers.delete(pad);
    pad.classList.remove("is-hot");
    pad.setAttribute("aria-pressed", "false");
  }

  function releasePads() {
    pads.forEach((pad) => {
      clearTimeout(padTimers.get(pad));
      padTimers.delete(pad);
      pad.classList.remove("is-hot");
      pad.setAttribute("aria-pressed", "false");
    });
  }

  function stopAll() {
    playing = false;
    onAir = false;
    micOn = false;
    airSeconds = 0;
    clockTenths = 0;
    trackElapsed = 0;
    micBtn.setAttribute("aria-pressed", "false");
    micLabel.textContent = "Включить микрофон";
    releasePads();
    renderClock();
    renderProgress();
    renderState();
    renderLevels();
  }

  function tick() {
    if (playing) {
      trackElapsed += (TICK_MS / 1000) * DEMO_SPEED;
      if (trackDuration > 0 && trackElapsed >= trackDuration) {
        if (flag("auto")) {
          stepTrack(1, false);
        } else {
          playing = false;
          trackElapsed = trackDuration;
          renderProgress();
          renderState();
          renderLevels();
        }
      } else {
        renderProgress();
      }

      clockTenths += TICK_MS / 1000;
      if (clockTenths >= 1) {
        const whole = Math.floor(clockTenths);
        clockTenths -= whole;
        airSeconds += whole;
        renderClock();
      }
    }
    renderLevels();
  }

  const LOG_LABELS = { info: "Инфо", warn: "Внимание", error: "Ошибка" };
  let logs = [];

  function renderLogs() {
    const query = logSearch.value.trim().toLowerCase();
    const visible = logs.filter((entry) => {
      const levelMatch = logFilter === "all" || entry.level === logFilter;
      return levelMatch && (!query || entry.text.toLowerCase().includes(query));
    });

    logList.innerHTML = "";
    visible.forEach((entry) => {
      const item = document.createElement("li");
      item.className = "log-item";
      const time = document.createElement("span");
      time.className = "log-time mono";
      time.textContent = entry.time;
      const badge = document.createElement("span");
      badge.className = "log-badge";
      badge.dataset.level = entry.level;
      badge.textContent = LOG_LABELS[entry.level] || entry.level;
      const text = document.createElement("span");
      text.className = "log-text";
      text.textContent = entry.text;
      item.append(time, badge, text);
      logList.appendChild(item);
    });

    logEmpty.hidden = visible.length > 0;
    logEmpty.textContent = logs.length ? "Ничего не найдено." : "Записей нет.";
  }

  function addLog(level, text) {
    logs.unshift({ time: formatClock(new Date()), level, text });
    if (logs.length > 60) logs.pop();
    renderLogs();
  }

  function renderPlan() {
    planList.innerHTML = "";
    planEvents.forEach((entry) => {
      const item = document.createElement("li");
      item.className = "plan-item";
      const time = document.createElement("span");
      time.className = "plan-time mono";
      time.textContent = entry.time;
      const name = document.createElement("span");
      name.className = "plan-name";
      name.textContent = entry.name;
      name.title = entry.jingle ? "Запуск поверх трека" : "Обычный запуск";
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "plan-remove";
      remove.dataset.planRemove = String(entry.id);
      remove.setAttribute("aria-label", `Удалить событие ${entry.name}`);
      remove.textContent = "×";
      item.append(time, name, remove);
      planList.appendChild(item);
    });
    planEmpty.hidden = planEvents.length > 0;
  }

  const eqInputs = [...app.querySelectorAll("[data-eq]")];
  const eqOutputs = new Map(
    [...app.querySelectorAll("[data-eq-out]")].map((output) => [output.dataset.eqOut, output])
  );
  const EQ_PRESETS = {
    flat: [0, 0, 0, 0, 0],
    voice: [-2, 0, 3, 2, -1],
    warm: [4, 3, 0, -1, -2],
    bright: [-1, 0, 1, 3, 4],
  };

  function renderEqValue(input) {
    const value = Number(input.value);
    const output = eqOutputs.get(input.dataset.eq);
    if (output) output.textContent = `${value > 0 ? "+" : ""}${value} дБ`;
  }

  function setEqPreset(name) {
    const values = EQ_PRESETS[name];
    if (!values) return;
    eqInputs.forEach((input, index) => {
      input.value = String(values[index]);
      renderEqValue(input);
    });
    app.querySelectorAll("[data-eq-preset]").forEach((button) => {
      const active = button.dataset.eqPreset === name;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  eqInputs.forEach((input) => {
    input.addEventListener("input", () => {
      renderEqValue(input);
      app.querySelectorAll("[data-eq-preset]").forEach((button) => {
        button.classList.remove("is-active");
        button.setAttribute("aria-pressed", "false");
      });
    });
  });
  app.querySelectorAll("[data-eq-preset]").forEach((button) => {
    button.addEventListener("click", () => setEqPreset(button.dataset.eqPreset));
  });
  app.querySelector("[data-eq-reset]").addEventListener("click", () => setEqPreset("flat"));

  const tabs = [...app.querySelectorAll("[data-tab]")];
  const panels = [...app.querySelectorAll("[data-panel]")];

  function activateTab(name) {
    tabs.forEach((tab) => {
      const active = tab.dataset.tab === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.panel !== name;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      activateTab(tabs[nextIndex].dataset.tab);
      tabs[nextIndex].focus();
    });
  });

  function linkName(value, prefix) {
    try {
      const parsed = new URL(value);
      const tail = parsed.pathname.split("/").filter(Boolean).pop();
      return `${prefix}: ${tail || parsed.hostname}`;
    } catch {
      return `${prefix}: новый трек`;
    }
  }

  function addFilesFrom(input) {
    const files = [...input.files];
    files.forEach((file) => {
      addTrack(file.name.replace(/\.[^.]+$/, ""), "--:--");
    });
    if (files.length) addLog("info", `В плейлист добавлено файлов: ${files.length}`);
    input.value = "";
  }

  addFilesBtn.addEventListener("click", () => fileInput.click());
  addFolderBtn.addEventListener("click", () => folderInput.click());
  emptyAddBtn.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => addFilesFrom(fileInput));
  folderInput.addEventListener("change", () => addFilesFrom(folderInput));

  clearBtn.addEventListener("click", () => {
    stopAll();
    trackList.innerHTML = "";
    trackEl.textContent = "Нет активного трека";
    trackSub.textContent = "Плейлист · MP3 · 128 kbps";
    trackDuration = 0;
    trackElapsed = 0;
    searchInput.value = "";
    renderProgress();
    renderPlaylist();
    addLog("info", "Плейлист очищен");
  });

  searchInput.addEventListener("input", renderPlaylist);

  ytBtn.addEventListener("click", () => {
    const open = ytRow.hidden;
    ytRow.hidden = !open;
    ytBtn.setAttribute("aria-expanded", String(open));
    if (open) ytInput.focus();
  });

  ytAdd.addEventListener("click", () => {
    const value = ytInput.value.trim();
    if (!value) {
      ytInput.setAttribute("aria-invalid", "true");
      ytInput.focus();
      return;
    }
    ytInput.removeAttribute("aria-invalid");
    addTrack(linkName(value, "YouTube"), "--:--");
    ytInput.value = "";
    ytRow.hidden = true;
    ytBtn.setAttribute("aria-expanded", "false");
    addLog("info", "Трек YouTube добавлен в плейлист (демо)");
  });

  ytInput.addEventListener("input", () => ytInput.removeAttribute("aria-invalid"));

  vkForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = vkForm.querySelector("input");
    const value = input.value.trim();
    if (!value) {
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
    input.removeAttribute("aria-invalid");
    addTrack(linkName(value, "VK"), "--:--");
    input.value = "";
    addLog("info", "Ссылка ВКонтакте добавлена в плейлист (демо)");
  });

  app.querySelectorAll(".source-btn").forEach((button) => {
    button.addEventListener("click", () => setSource(button.dataset.source, true));
  });

  app.querySelectorAll("[data-flag]").forEach((button) => {
    button.addEventListener("click", () => {
      const checked = button.getAttribute("aria-checked") !== "true";
      button.setAttribute("aria-checked", String(checked));
    });
  });

  playBtn.addEventListener("click", () => {
    if (!trackButtons().length) {
      emptyPlaylist.hidden = false;
      addFilesBtn.focus();
      return;
    }
    if (!trackList.querySelector(".track.is-active")) selectTrack(trackButtons()[0]);
    if (!playing && trackElapsed >= trackDuration) {
      trackElapsed = 0;
      renderProgress();
    }
    playing = !playing;
    renderState();
    renderLevels();
  });

  stopBtn.addEventListener("click", stopAll);
  prevBtn.addEventListener("click", () => stepTrack(-1));
  nextBtn.addEventListener("click", () => stepTrack(1));

  micBtn.addEventListener("click", () => {
    micOn = !micOn;
    micBtn.setAttribute("aria-pressed", String(micOn));
    micLabel.textContent = micOn ? "Выключить микрофон" : "Включить микрофон";
    renderLevels();
    addLog("info", micOn ? "Микрофон включён" : "Микрофон выключен");
  });

  trackList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-track-item]");
    if (!button) return;
    selectTrack(button);
    if (!playing) {
      playing = true;
      renderState();
      renderLevels();
    }
  });

  progressEl.addEventListener("input", () => {
    trackElapsed = Number(progressEl.value);
    renderProgress();
  });

  airInput.addEventListener("input", () => {
    airLabel.textContent = `${airInput.value}%`;
    renderLevels();
  });
  monitorInput.addEventListener("input", () => {
    monitorLabel.textContent = `${monitorInput.value}%`;
  });
  gainInput.addEventListener("input", () => {
    gainLabel.textContent = `${gainInput.value}%`;
    renderLevels();
  });
  duckInput.addEventListener("input", () => {
    duckLabel.textContent = `${duckInput.value}%`;
    renderLevels();
  });
  crossfadeInput.addEventListener("input", () => {
    crossfadeLabel.textContent = `${crossfadeInput.value} с`;
  });

  app.querySelector("[data-duck-speed]").addEventListener("input", (event) => {
    app.querySelector("[data-duck-speed]").previousElementSibling.querySelector("output").textContent = `${event.target.value} мс`;
  });
  app.querySelector("[data-duck-release]").addEventListener("input", (event) => {
    app.querySelector("[data-duck-release]").previousElementSibling.querySelector("output").textContent = `${event.target.value} мс`;
  });

  pads.forEach((pad) => {
    pad.addEventListener("click", () => {
      if (pad.getAttribute("aria-pressed") === "true") {
        deactivatePad(pad);
        return;
      }
      pad.classList.add("is-hot");
      pad.setAttribute("aria-pressed", "true");
      if (!playing) {
        playing = true;
        renderState();
      }
      addLog("info", `Джингл ${pad.dataset.pad} в эфире`);
      padTimers.set(
        pad,
        setTimeout(() => {
          deactivatePad(pad);
        }, 2400)
      );
    });
  });

  app.querySelector("[data-stop-all]").addEventListener("click", () => {
    releasePads();
    addLog("info", "Все джинглы остановлены");
  });

  airShow.addEventListener("click", () => {
    const show = airPass.type === "password";
    airPass.type = show ? "text" : "password";
    airShow.textContent = show ? "Скрыть" : "Показать";
  });

  airServer.addEventListener("input", () => {
    airError.hidden = true;
    airServer.removeAttribute("aria-invalid");
  });

  airForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (onAir) {
      onAir = false;
      playing = false;
      renderState();
      renderLevels();
      addLog("info", "Трансляция остановлена");
      return;
    }

    const server = airServer.value.trim();
    if (!server) {
      airError.hidden = false;
      airServer.setAttribute("aria-invalid", "true");
      airServer.focus();
      return;
    }

    airError.hidden = true;
    airServer.removeAttribute("aria-invalid");
    onAir = true;
    playing = true;
    renderState();
    renderLevels();
    addLog("info", `Трансляция запущена: ${server}`);
  });

  planForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = planName.value.trim();
    if (!name) {
      planName.focus();
      return;
    }
    planEvents.push({
      id: Date.now(),
      time: planTime.value || "12:00",
      name,
      jingle: app.querySelector("[data-plan-jingle]").checked,
    });
    renderPlan();
    addLog("info", `Событие добавлено: ${name}`);
  });

  planList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-plan-remove]");
    if (!button) return;
    planEvents = planEvents.filter((entry) => String(entry.id) !== button.dataset.planRemove);
    renderPlan();
  });

  app.querySelectorAll("[data-log-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      logFilter = button.dataset.logFilter;
      app.querySelectorAll("[data-log-filter]").forEach((other) => {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      renderLogs();
    });
  });

  logSearch.addEventListener("input", renderLogs);

  app.querySelector("[data-log-clear]").addEventListener("click", () => {
    logs = [];
    renderLogs();
  });

  app.querySelector("[data-log-export]").addEventListener("click", () => {
    if (!logs.length) {
      logEmpty.hidden = false;
      logEmpty.textContent = "Экспортировать нечего.";
      return;
    }
    const content = logs.map((entry) => `${entry.time} [${entry.level}] ${entry.text}`).join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "omniair-log.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (document.activeElement && typeof document.activeElement.blur === "function") {
        document.activeElement.blur();
      }
      if (playing || onAir || micOn) stopAll();
      return;
    }
    if (!app.contains(document.activeElement)) return;
    if (/^F[1-8]$/.test(event.key)) {
      event.preventDefault();
      const pad = pads[Number(event.key.slice(1)) - 1];
      if (pad) pad.click();
    }
    if (event.key === "F9") {
      event.preventDefault();
      micBtn.click();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearInterval(tickTimer);
      tickTimer = null;
    } else if (!tickTimer) {
      tickTimer = setInterval(tick, TICK_MS);
    }
  });

  const initial = trackButtons().find((button) => button.classList.contains("is-active"));
  if (initial) {
    trackDuration = parseDur(initial.dataset.dur) || 222;
    trackEl.textContent = initial.dataset.name;
  }

  const seedTime = new Date();
  logs = [
    { time: formatClock(new Date(seedTime.getTime() - 8000)), level: "info", text: "Плейлист загружен: 8 треков" },
    { time: formatClock(new Date(seedTime.getTime() - 21000)), level: "info", text: "Запуск аудиодвижка" },
    { time: formatClock(new Date(seedTime.getTime() - 38000)), level: "info", text: "Аудиодвижок инициализирован" },
  ];

  setEqPreset("flat");
  renderPlaylist();
  renderClock();
  renderProgress();
  renderState();
  renderLevels();
  renderLogs();
  renderPlan();
  tickTimer = setInterval(tick, TICK_MS);
}
