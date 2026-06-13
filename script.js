const STORAGE_KEYS = {
  progress: "gym50_progress",
  completedDays: "gym50_completed_days",
  streak: "gym50_streak",
  theme: "gym50_theme"
};

const workouts = [
  {
    dayName: "Montag",
    type: "Chest",
    setInfo: "All is 4 reps x 8 - 10set.",
    exercises: [
      "Flat Bench Barbell Press",
      "Landmine Chest Press",
      "Flat Bench Dumbbell Fly",
      "Dumbbell Pullover",
      "Smith Machine Incline Press",
      "High To Low Cable Fly",
      "Low To High Cable Fly",
      "Cable Kneeling Crunch (4 reps x 15 - 20set. )",
      "Hanging Straight Leg Raises (4 reps x 15 - 20set. )",
      "V-Up (4 reps x 15 - 20set. )",
      "Alternative Heel Touches (4 reps x 15 - 20set. )",
      "Russian Twist (4 reps x 15 - 20set. )",
      "Plank Hold  (4 reps x 15 - 20set. )"
    ],
    videos: ["https://youtu.be/QUZPXkJsb0U", "https://youtu.be/H92gm4N-Ot4"]
  },
  {
    dayName: "Dienstag",
    type: "Forearms",
    setInfo: "All is 4 reps x 8 - 10set.",
    exercises: [
      "Dumbbell Zottman Curl",
      "EZ Bar Reverse Curl",
      "Seated Barbell Wrist Curl",
      "Seated Barbell Reverse Wrist Curl",
      "Cable Rope Hammer Curl",
      "Wrist Roller",
      "Cable Kneeling Crunch (4 reps x 15 - 20set. )",
      "Hanging Straight Leg Raises (4 reps x 15 - 20set. )",
      "V-Up  (4 reps x 15 - 20set. )",
      "Alternative Heel Touches (4 reps x 15 - 20set. )",
      "Russian Twist  (4 reps x 15 - 20set. )",
      "Plank Hold   (4 reps x 15 - 20set. )"
    ],
    videos: ["https://youtu.be/DmTP9etZzqA", "https://youtu.be/H92gm4N-Ot4"]
  },
  {
    dayName: "Mittwoch",
    type: "Bicep",
    setInfo: "All is 4 reps x 8 - 10set.",
    exercises: [
      "Cross Body Dumbbell Hammer Curl",
      "Barbell Preacher Curl",
      "Dumbbell Waiter Curl",
      "Incline Bench Dumbbell Curl",
      "Barbell Spider Curl",
      "Cable Curl",
      "Cable Kneeling Crunch (4 reps x 15 - 20set. )",
      "Hanging Straight Leg Raises (4 reps x 15 - 20set. )",
      "V-Up  (4 reps x 15 - 20set. )",
      "Alternative Heel Touches (4 reps x 15 - 20set. )",
      "Russian Twist  (4 reps x 15 - 20set. )",
      "Plank Hold   (4 reps x 15 - 20set. )"
    ],
    videos: ["https://youtu.be/D9u_gM0yJ1w", "https://youtu.be/H92gm4N-Ot4"]
  },
  {
    dayName: "Donnerstag",
    type: "Tricep",
    setInfo: "All is 4 reps x 8 - 10set.",
    exercises: [
      "Close Grip Bench Press",
      "Rope Pushdown",
      "Dumbbell Overhead Extension",
      "Incline EZ Bar Skull Crushers",
      "Single Arm Cable Triceps Extension",
      "Machine Triceps Dips",
      "Cable Kneeling Crunch (4 reps x 15 - 20set. )",
      "Hanging Straight Leg Raises (4 reps x 15 - 20set. )",
      "V-Up  (4 reps x 15 - 20set. )",
      "Alternative Heel Touches (4 reps x 15 - 20set. )",
      "Russian Twist  (4 reps x 15 - 20set. )",
      "Plank Hold   (4 reps x 15 - 20set. )"
    ],
    videos: ["https://youtu.be/XoN9sQBKHd0", "https://youtu.be/H92gm4N-Ot4"]
  },
  {
    dayName: "Freitag",
    type: "Shoulder",
    setInfo: "All is 4 reps x 8 - 10set.",
    exercises: [
      "Seated Dumbbell Shoulder Press",
      "Seated Dumbbell Lateral Raise",
      "Barbell Military Press",
      "Plate Front Raise",
      "Machine Reverse Fly",
      "Single Arm Cable Lateral Raise",
      "Barbell Shrugs",
      "Cable Kneeling Crunch (4 reps x 15 - 20set. )",
      "Hanging Straight Leg Raises (4 reps x 15 - 20set. )",
      "V-Up  (4 reps x 15 - 20set. )",
      "Alternative Heel Touches (4 reps x 15 - 20set. )",
      "Russian Twist  (4 reps x 15 - 20set. )",
      "Plank Hold   (4 reps x 15 - 20set. )"
    ],
    videos: ["https://youtu.be/jFPAe4DeVXk", "https://youtu.be/H92gm4N-Ot4"]
  },
  {
    dayName: "Samstag",
    type: "Legs",
    setInfo: "All is 4 reps x 8 - 10set.",
    exercises: [
      "Barbell Squat",
      "Leg Extension",
      "Leg Press",
      "Dumbbell Stiff Leg Deadlift",
      "Lying Leg Curl",
      "Barbell Walking Lunges",
      "Standing Calf Raises"
    ],
    videos: ["https://youtu.be/3n71HMPSgbE"]
  }
];

const totalDays = 24;
let selectedDay = 1;
let activeVideoIndex = 0;
let progress = readJson(STORAGE_KEYS.progress, {});
let completedDays = readJson(STORAGE_KEYS.completedDays, []);

const els = {
  daySelector: document.getElementById("daySelector"),
  exerciseSearch: document.getElementById("exerciseSearch"),
  resetButton: document.getElementById("resetButton"),
  themeToggle: document.getElementById("themeToggle"),
  themeIcon: document.getElementById("themeIcon"),
  dayLabel: document.getElementById("dayLabel"),
  workoutTitle: document.getElementById("workoutTitle"),
  setInfo: document.getElementById("setInfo"),
  dailyComplete: document.getElementById("dailyComplete"),
  completionBadge: document.getElementById("completionBadge"),
  exerciseList: document.getElementById("exerciseList"),
  videoTitle: document.getElementById("videoTitle"),
  watchButton: document.getElementById("watchButton"),
  videoEmbed: document.getElementById("videoEmbed"),
  videoButtons: document.getElementById("videoButtons"),
  overallPercent: document.getElementById("overallPercent"),
  overallBar: document.getElementById("overallBar"),
  completedDays: document.getElementById("completedDays"),
  daysBar: document.getElementById("daysBar"),
  streakCount: document.getElementById("streakCount"),
  badgeText: document.getElementById("badgeText"),
  totalExercises: document.getElementById("totalExercises"),
  checkedExercises: document.getElementById("checkedExercises"),
  currentDayProgress: document.getElementById("currentDayProgress"),
  calendarGrid: document.getElementById("calendarGrid")
};

init();

function init() {
  applyTheme(localStorage.getItem(STORAGE_KEYS.theme) || "dark");
  normalizeStoredProgress();
  buildDaySelector();
  bindEvents();
  render();
}

function bindEvents() {
  els.daySelector.addEventListener("change", () => {
    selectedDay = Number(els.daySelector.value);
    activeVideoIndex = 0;
    render();
  });

  els.exerciseSearch.addEventListener("input", renderExercises);

  els.dailyComplete.addEventListener("change", () => {
    const workout = getWorkoutForDay(selectedDay);
    progress[selectedDay] = workout.exercises.map(() => els.dailyComplete.checked);
    setDayCompleted(selectedDay, els.dailyComplete.checked);
    saveState();
    render();
  });

  els.resetButton.addEventListener("click", () => {
    if (!confirm("Reset all 24-day progress?")) return;
    progress = {};
    completedDays = [];
    saveState();
    render();
  });

  els.themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.classList.contains("light") ? "dark" : "light";
    applyTheme(nextTheme);
  });
}

function buildDaySelector() {
  els.daySelector.innerHTML = "";
  for (let day = 1; day <= totalDays; day += 1) {
    const workout = getWorkoutForDay(day);
    const option = document.createElement("option");
    option.value = day;
    option.textContent = `Day ${day} - ${workout.dayName} (${workout.type})`;
    els.daySelector.appendChild(option);
  }
}

function render() {
  const workout = getWorkoutForDay(selectedDay);
  els.daySelector.value = String(selectedDay);
  els.dayLabel.textContent = `Day ${selectedDay}`;
  els.workoutTitle.textContent = `${workout.dayName} - ${workout.type}`;
  els.setInfo.textContent = workout.setInfo;
  els.videoTitle.textContent = workout.type;
  renderExercises();
  renderVideos(workout);
  renderDashboard();
  renderCalendar();
}

function renderExercises() {
  const workout = getWorkoutForDay(selectedDay);
  const dayProgress = ensureDayProgress(selectedDay);
  const query = els.exerciseSearch.value.trim().toLowerCase();
  els.exerciseList.innerHTML = "";

  workout.exercises.forEach((exercise, index) => {
    if (query && !exercise.toLowerCase().includes(query)) return;

    const row = document.createElement("label");
    row.className = `exercise-row${dayProgress[index] ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(dayProgress[index]);
    checkbox.addEventListener("change", () => {
      dayProgress[index] = checkbox.checked;
      progress[selectedDay] = dayProgress;
      setDayCompleted(selectedDay, dayProgress.every(Boolean));
      saveState();
      render();
    });

    const name = document.createElement("span");
    name.textContent = exercise;

    row.append(checkbox, name);
    els.exerciseList.appendChild(row);
  });

  const completed = dayProgress.filter(Boolean).length;
  const percent = Math.round((completed / workout.exercises.length) * 100);
  const isComplete = completed === workout.exercises.length;
  els.dailyComplete.checked = isComplete;
  els.completionBadge.textContent = isComplete ? "Completion Badge: Complete" : `In Progress: ${percent}%`;
  els.currentDayProgress.textContent = `${percent}%`;
}

function renderVideos(workout) {
  const activeUrl = workout.videos[activeVideoIndex] || workout.videos[0];
  els.watchButton.href = activeUrl;
  els.videoEmbed.src = `https://www.youtube.com/embed/${getYoutubeId(activeUrl)}`;
  els.videoButtons.innerHTML = "";

  workout.videos.forEach((url, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = index === 0 ? "Main Video" : "Extra Video";
    button.className = index === activeVideoIndex ? "active" : "";
    button.addEventListener("click", () => {
      activeVideoIndex = index;
      renderVideos(workout);
    });
    els.videoButtons.appendChild(button);
  });
}

function renderDashboard() {
  const totals = getExerciseTotals();
  const overall = totals.total ? Math.round((totals.checked / totals.total) * 100) : 0;
  const completedCount = completedDays.length;
  const dayPercent = Math.round((completedCount / totalDays) * 100);
  const streak = calculateStreak();

  localStorage.setItem(STORAGE_KEYS.streak, String(streak));
  els.overallPercent.textContent = `${overall}%`;
  els.overallBar.style.width = `${overall}%`;
  els.completedDays.textContent = String(completedCount);
  els.daysBar.style.width = `${dayPercent}%`;
  els.streakCount.textContent = `${streak} ${streak === 1 ? "day" : "days"}`;
  els.badgeText.textContent = getBadgeText(completedCount, overall);
  els.totalExercises.textContent = String(totals.total);
  els.checkedExercises.textContent = String(totals.checked);
}

function renderCalendar() {
  els.calendarGrid.innerHTML = "";
  for (let day = 1; day <= totalDays; day += 1) {
    const button = document.createElement("button");
    const percent = getDayPercent(day);
    button.type = "button";
    button.textContent = day;
    button.title = `Day ${day}: ${percent}%`;
    button.className = "calendar-day";
    if (percent === 100) button.classList.add("complete");
    else if (percent > 0) button.classList.add("partial");
    if (day === selectedDay) button.classList.add("active");
    button.addEventListener("click", () => {
      selectedDay = day;
      activeVideoIndex = 0;
      render();
    });
    els.calendarGrid.appendChild(button);
  }
}

function getWorkoutForDay(day) {
  return workouts[(day - 1) % workouts.length];
}

function ensureDayProgress(day) {
  const workout = getWorkoutForDay(day);
  if (!Array.isArray(progress[day]) || progress[day].length !== workout.exercises.length) {
    progress[day] = workout.exercises.map(() => false);
  }
  return progress[day];
}

function setDayCompleted(day, complete) {
  const dayNumber = Number(day);
  const exists = completedDays.includes(dayNumber);
  if (complete && !exists) completedDays.push(dayNumber);
  if (!complete && exists) completedDays = completedDays.filter((item) => item !== dayNumber);
  completedDays.sort((a, b) => a - b);
}

function getDayPercent(day) {
  const workout = getWorkoutForDay(day);
  const dayProgress = progress[day] || [];
  const completed = dayProgress.filter(Boolean).length;
  return Math.round((completed / workout.exercises.length) * 100);
}

function getExerciseTotals() {
  let total = 0;
  let checked = 0;
  for (let day = 1; day <= totalDays; day += 1) {
    const workout = getWorkoutForDay(day);
    const dayProgress = progress[day] || [];
    total += workout.exercises.length;
    checked += dayProgress.filter(Boolean).length;
  }
  return { total, checked };
}

function calculateStreak() {
  let best = 0;
  let current = 0;
  for (let day = 1; day <= totalDays; day += 1) {
    if (completedDays.includes(day)) {
      current += 1;
      best = Math.max(best, current);
    } else {
      current = 0;
    }
  }
  return best;
}

function getBadgeText(completedCount, overall) {
  if (completedCount === totalDays) return "24-Day Champion";
  if (overall >= 75) return "Strong Finish";
  if (overall >= 40) return "Solid Momentum";
  if (completedCount > 0) return "Streak Started";
  return "Start Day 1";
}

function getYoutubeId(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) return parsed.pathname.slice(1);
    return parsed.searchParams.get("v") || "";
  } catch {
    return "";
  }
}

function applyTheme(theme) {
  document.documentElement.classList.toggle("light", theme === "light");
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  els.themeIcon.textContent = theme === "light" ? "L" : "D";
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(progress));
  localStorage.setItem(STORAGE_KEYS.completedDays, JSON.stringify(completedDays));
  localStorage.setItem(STORAGE_KEYS.streak, String(calculateStreak()));
}

function normalizeStoredProgress() {
  completedDays = completedDays.filter((day) => Number(day) >= 1 && Number(day) <= totalDays);
  Object.keys(progress).forEach((day) => {
    const dayNumber = Number(day);
    if (dayNumber < 1 || dayNumber > totalDays) delete progress[day];
  });
  saveState();
}

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}
