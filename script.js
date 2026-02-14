const gaps = [1, 3, 7, 14, 30];

const day0El = document.getElementById("day0");
const calcBtn = document.getElementById("calcBtn");
const results = document.getElementById("results");
const chips = document.getElementById("chips");
const tbody = document.getElementById("tbody");
const copyBtn = document.getElementById("copyBtn");
const resetBtn = document.getElementById("resetBtn");

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function fmtDate(date) {
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function fmtDay(date) {
  return date.toLocaleDateString(undefined, { weekday: "long" });
}

function buildSchedule(day0Str) {
  const base = new Date(day0Str + "T00:00:00"); // safe parse
  const rows = gaps.map(g => {
    const date = addDays(base, g);
    return { gap: g, date, dateText: fmtDate(date), dayText: fmtDay(date) };
  });
  return { base, rows };
}

function render(schedule) {
  results.classList.remove("hidden");
  chips.innerHTML = "";
  tbody.innerHTML = "";

  // chips
  for (const r of schedule.rows) {
    const div = document.createElement("div");
    div.className = "chip";
    div.textContent = `Day ${r.gap}: ${r.dateText}`;
    chips.appendChild(div);
  }

  // table rows
  for (const r of schedule.rows) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>Day ${r.gap}</td>
      <td>${r.dateText}</td>
      <td>${r.dayText}</td>
    `;
    tbody.appendChild(tr);
  }

  // stash for copy
  results.dataset.copyText =
    `Spaced Repetition “Gold” Schedule\n` +
    `Day 0: ${fmtDate(schedule.base)} (${fmtDay(schedule.base)})\n` +
    schedule.rows.map(r => `Day ${r.gap}: ${r.dateText} (${r.dayText})`).join("\n");
}

calcBtn.addEventListener("click", () => {
  const day0 = day0El.value;
  if (!day0) {
    alert("Please choose Day 0 date first.");
    return;
  }
  const schedule = buildSchedule(day0);
  render(schedule);
});

copyBtn.addEventListener("click", async () => {
  const text = results.dataset.copyText || "";
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    alert("Copied ✅");
  } catch {
    // fallback
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    alert("Copied ✅");
  }
});

resetBtn.addEventListener("click", () => {
  day0El.value = "";
  results.classList.add("hidden");
  chips.innerHTML = "";
  tbody.innerHTML = "";
  delete results.dataset.copyText;
});

// Nice default: set Day 0 = today
(function setToday(){
  const t = new Date();
  const yyyy = t.getFullYear();
  const mm = String(t.getMonth() + 1).padStart(2, "0");
  const dd = String(t.getDate()).padStart(2, "0");
  day0El.value = `${yyyy}-${mm}-${dd}`;
})();
