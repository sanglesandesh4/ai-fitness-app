const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const exercises = [
  {
    name: "Slow Pushup",
    muscle: "Chest",
    equipment: "Bodyweight",
    difficulty: "Intermediate",
    steps: ["Keep your body straight", "Lower your chest slowly", "Pause for one second", "Push back up"],
    cue: "AI form tip: keep your elbows slightly close to your body, not wide out to the sides."
  },
  {
    name: "Dumbbell Squat",
    muscle: "Legs",
    equipment: "Dumbbells",
    difficulty: "Beginner",
    steps: ["Stand with feet shoulder-width apart", "Hold one dumbbell near your chest", "Bend your knees and sit down like using a chair", "Stand back up tall"],
    cue: "AI form tip: keep your knees pointing in the same direction as your toes."
  },
  {
    name: "Back-of-Leg Dumbbell Bend",
    muscle: "Back",
    equipment: "Barbell",
    difficulty: "Intermediate",
    steps: ["Stand tall with a weight in your hands", "Keep knees slightly bent", "Push your hips backward", "Stand up and squeeze your butt muscles"],
    cue: "AI form tip: keep the weight close to your legs and do not round your back."
  },
  {
    name: "Cable Anti-Twist Press",
    muscle: "Core",
    equipment: "Machine",
    difficulty: "Beginner",
    steps: ["Stand sideways next to the cable machine", "Hold the handle at your chest", "Push your hands straight forward", "Try not to let your body twist"],
    cue: "AI form tip: keep your chest and hips facing forward while your arms move."
  },
  {
    name: "Downward Shoulder Tap",
    muscle: "Shoulders",
    equipment: "Bodyweight",
    difficulty: "Advanced",
    steps: ["Start with hands and feet on the floor", "Lift your hips up high", "Touch one shoulder with the opposite hand", "Switch sides slowly"],
    cue: "AI form tip: move slowly so your body does not rock side to side."
  },
  {
    name: "Yoga Stretch Lunge",
    muscle: "Legs",
    equipment: "Mat",
    difficulty: "Beginner",
    steps: ["Step one foot forward", "Bend the front knee gently", "Reach your arms overhead", "Breathe slowly and hold"],
    cue: "AI form tip: keep your front knee above your ankle for better balance."
  }
];

const meals = {
  Balanced: {
    calories: 2250,
    macros: [["Protein", 165, 70], ["Carbs", 255, 62], ["Fat", 72, 48]],
    plan: [["Breakfast", "Greek yogurt, berries, oats"], ["Lunch", "Chicken quinoa bowl"], ["Dinner", "Salmon, rice, greens"], ["Snack", "Apple with peanut butter"]]
  },
  Vegetarian: {
    calories: 2150,
    macros: [["Protein", 135, 58], ["Carbs", 280, 68], ["Fat", 66, 44]],
    plan: [["Breakfast", "Paneer veggie scramble"], ["Lunch", "Lentil power bowl"], ["Dinner", "Tofu tikka with millet"], ["Snack", "Curd, fruit, seeds"]]
  },
  Vegan: {
    calories: 2050,
    macros: [["Protein", 120, 52], ["Carbs", 300, 72], ["Fat", 58, 39]],
    plan: [["Breakfast", "Soy smoothie bowl"], ["Lunch", "Chickpea salad wrap"], ["Dinner", "Tempeh stir fry"], ["Snack", "Hummus and carrots"]]
  },
  Keto: {
    calories: 1950,
    macros: [["Protein", 145, 64], ["Carbs", 45, 18], ["Fat", 132, 78]],
    plan: [["Breakfast", "Eggs, avocado, spinach"], ["Lunch", "Paneer salad bowl"], ["Dinner", "Grilled fish and zucchini"], ["Snack", "Nuts and cheese"]]
  }
};

const foodDatabase = [
  { keys: ["chicken rice bowl", "chicken rice", "chicken quinoa bowl"], name: "Chicken Rice Bowl", serving: "1 bowl", grams: 350, calories: 520, protein: 38, carbs: 58, fat: 14, note: "Good balanced meal after strength training." },
  { keys: ["paneer curry", "paneer", "paneer tikka"], name: "Paneer Curry", serving: "1 cup", grams: 200, calories: 410, protein: 22, carbs: 18, fat: 28, note: "High protein vegetarian option, but also higher in fat." },
  { keys: ["banana"], name: "Banana", serving: "1 medium", grams: 118, calories: 105, protein: 1, carbs: 27, fat: 0, note: "Quick energy before a workout." },
  { keys: ["oats", "oatmeal"], name: "Oats", serving: "1 bowl cooked", grams: 240, calories: 300, protein: 10, carbs: 54, fat: 6, note: "Slow-digesting carbs for breakfast or pre-workout." },
  { keys: ["egg omelette", "omelette", "eggs"], name: "Egg Omelette", serving: "2 eggs", grams: 120, calories: 210, protein: 14, carbs: 2, fat: 16, note: "Protein-rich breakfast with low carbs." },
  { keys: ["dal rice", "dal chawal", "lentil rice"], name: "Dal Rice", serving: "1 plate", grams: 350, calories: 460, protein: 16, carbs: 78, fat: 8, note: "Comfort meal with good carbs and moderate protein." },
  { keys: ["protein shake", "whey shake", "shake"], name: "Protein Shake", serving: "1 scoop with water", grams: 35, calories: 130, protein: 25, carbs: 3, fat: 2, note: "Easy way to increase daily protein." },
  { keys: ["greek yogurt", "curd", "yogurt"], name: "Greek Yogurt", serving: "200 g", grams: 200, calories: 150, protein: 18, carbs: 9, fat: 4, note: "Good snack for protein and gut health." },
  { keys: ["salmon rice", "salmon"], name: "Salmon With Rice", serving: "1 plate", grams: 360, calories: 610, protein: 42, carbs: 52, fat: 24, note: "High protein meal with healthy fats." },
  { keys: ["apple peanut butter", "apple with peanut butter"], name: "Apple With Peanut Butter", serving: "1 apple + 1 tbsp peanut butter", grams: 130, calories: 190, protein: 4, carbs: 28, fat: 8, note: "Good snack, but peanut butter adds calories quickly." }
];

const workoutTemplates = {
  Strength: ["Chair squats", "Wall or knee pushups", "Glute bridges", "Back rows with a band or towel", "Farmer carry with bags"],
  "Weight loss": ["Easy warm-up stretches", "Bodyweight circuit", "Brisk walk or light jog", "Abdominal hold", "Slow breathing cooldown"],
  "Muscle gain": ["Squats or leg press", "Chest press or pushups", "Dumbbell rows", "Shoulder press", "Arm curls and triceps extensions"],
  Cardio: ["Easy warm-up walk", "Fast walk intervals", "Steady jogging or cycling", "Slow recovery walk", "Full-body stretching"],
  Yoga: ["Gentle warm-up flow", "Standing lunge poses", "Balance practice", "Hip and back stretches", "Calm breathing"],
  Calisthenics: ["Pushups", "Assisted pullups or towel rows", "Lunges", "Plank hold", "Stretching"],
  HIIT: ["Jumping jacks", "Squat jumps or fast squats", "Mountain climbers", "High knees", "Slow cooldown walk"]
};

const weeklyDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let selectedWorkoutMode = "Home";
let waterGlasses = 5;
let toastTimer;
let dashboardState = {
  weight: 74,
  bmi: 25,
  goal: "Muscle gain",
  experience: "Intermediate",
  days: 4,
  calories: 2190,
  trend: [42, 48, 46, 55, 62, 68, 75, 81],
  split: [35, 25, 20, 12, 8],
  splitLabel: "Balanced"
};

function initTheme() {
  const saved = localStorage.getItem("astrafit-theme");
  if (saved === "light") document.body.classList.add("light");
  updateThemeIcon();
  $("[data-theme-toggle]").addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem("astrafit-theme", document.body.classList.contains("light") ? "light" : "dark");
    updateThemeIcon();
    drawCharts();
  });
}

function updateThemeIcon() {
  $(".theme-icon").textContent = document.body.classList.contains("light") ? "☀" : "☾";
}

function initNav() {
  const header = $("[data-header]");
  const navLinks = $("[data-nav-links]");
  $("[data-nav-toggle]").addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) navLinks.classList.remove("open");
  });
  window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 16), { passive: true });
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
    { threshold: 0.14 }
  );
  $$(".reveal").forEach((node) => observer.observe(node));
}

function initHeroCanvas() {
  const canvas = $("[data-hero-canvas]");
  const ctx = canvas.getContext("2d");
  const particles = Array.from({ length: 64 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.0012,
    vy: (Math.random() - 0.5) * 0.0012,
    r: 1 + Math.random() * 2
  }));

  function resize() {
    canvas.width = canvas.offsetWidth * devicePixelRatio;
    canvas.height = canvas.offsetHeight * devicePixelRatio;
  }

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = devicePixelRatio;
    particles.forEach((p, index) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > 1) p.vx *= -1;
      if (p.y < 0 || p.y > 1) p.vy *= -1;
      const x = p.x * w;
      const y = p.y * h;
      ctx.beginPath();
      ctx.arc(x, y, p.r * devicePixelRatio, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(65,240,194,0.62)";
      ctx.fill();
      for (let j = index + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = x - q.x * w;
        const dy = y - q.y * h;
        const distance = Math.hypot(dx, dy);
        if (distance < 150 * devicePixelRatio) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(q.x * w, q.y * h);
          ctx.strokeStyle = `rgba(95,168,255,${0.17 * (1 - distance / (150 * devicePixelRatio))})`;
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  draw();
}

function initPlanForm() {
  const form = $("[data-plan-form]");
  const daysRange = $("[data-days-range]");
  const daysOutput = $("[data-days-output]");
  const status = $("[data-plan-status]");
  const planCard = $("[data-plan-card]");
  daysRange.addEventListener("input", () => (daysOutput.textContent = daysRange.value));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "Generating adaptive workout, nutrition, and recovery plan...";
    const data = Object.fromEntries(new FormData(form).entries());
    const heightM = Number(data.height) / 100;
    const bmi = Number(data.weight) / (heightM * heightM);
    const bmr = 10 * Number(data.weight) + 6.25 * Number(data.height) - 5 * Number(data.age) + (data.gender === "Male" ? 5 : -161);
    const calories = Math.round((bmr * 1.45) / 10) * 10;
    const split = buildSplit(data.goal, data.experience, Number(data.days));
    const generatedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    dashboardState = buildDashboardState(data, bmi, calories);
    $("[data-bmi-output]").textContent = bmi.toFixed(1);
    $("[data-bmi-note]").textContent = bmi < 18.5 ? "AI suggests lean-mass focus" : bmi > 25 ? "AI suggests recomposition focus" : "Healthy range";
    $("[data-plan-result]").innerHTML = `
      <div class="status-pill">${data.experience} ${data.mode} plan</div>
      <h3>${data.goal} program, ${data.days} days/week</h3>
      <p><strong>Generated at ${generatedAt}</strong> from your latest profile inputs.</p>
      <ul>
        <li>BMI estimate: <strong>${bmi.toFixed(1)}</strong> with a ${calories} kcal starting target.</li>
        <li>Training split: ${split}.</li>
        <li>Macros: ${Math.round(Number(data.weight) * 2)}g protein, carbs adjusted around training, fats for hormone support.</li>
        <li>Recovery: ${7 - Number(data.days)} rest or active recovery day${7 - Number(data.days) === 1 ? "" : "s"} with sleep and stress checks.</li>
        <li>AI reminder: adjust load if soreness is above 7/10 or sleep drops below 6 hours.</li>
      </ul>
    `;
    status.textContent = `Plan generated at ${generatedAt}. See the highlighted result panel.`;
    planCard.classList.remove("updated");
    void planCard.offsetWidth;
    planCard.classList.add("updated");
    planCard.focus({ preventScroll: true });
    planCard.scrollIntoView({ behavior: "smooth", block: "center" });
    updateDashboard();
    showToast("Adaptive plan generated.");
  });
}

function buildDashboardState(data, bmi, calories) {
  const days = Number(data.days);
  const weight = Number(data.weight);
  const intensity = data.experience === "Advanced" ? 1.25 : data.experience === "Beginner" ? 0.85 : 1;
  const goalBurn = {
    "Weight loss": 520,
    Strength: 430,
    "Muscle gain": 390,
    Endurance: 560,
    Mobility: 260,
    "General wellness": 330
  };
  const monthlyBurn = Math.round((goalBurn[data.goal] || 380) * days * 4.3 * intensity);
  const streak = Math.max(3, Math.round(days * (data.experience === "Advanced" ? 5 : data.experience === "Beginner" ? 3 : 4)));
  const splitMap = {
    "Weight loss": { values: [30, 30, 20, 12, 8], label: "Fat loss" },
    Strength: { values: [42, 24, 16, 10, 8], label: "Strength" },
    "Muscle gain": { values: [38, 28, 18, 10, 6], label: "Muscle" },
    Endurance: { values: [20, 45, 15, 12, 8], label: "Endurance" },
    Mobility: { values: [18, 18, 18, 38, 8], label: "Mobility" },
    "General wellness": { values: [25, 25, 20, 20, 10], label: "Wellness" }
  };
  const trendBase = data.goal === "Weight loss" ? [82, 80, 79, 77, 76, 74, 73, 72] : [42, 46, 50, 54, 59, 63, 68, 72];
  const split = splitMap[data.goal] || splitMap["General wellness"];

  return {
    weight,
    bmi,
    goal: data.goal,
    experience: data.experience,
    mode: data.mode,
    days,
    calories,
    monthlyBurn,
    streak,
    trend: trendBase.map((value) => value + (days - 4) * 2),
    split: split.values,
    splitLabel: split.label
  };
}

function updateDashboard() {
  const level = dashboardState.experience === "Advanced" ? 12 : dashboardState.experience === "Beginner" ? 4 : 8;
  $("[data-weight-output]").textContent = `${dashboardState.weight.toFixed(1)} kg`;
  $("[data-weight-note]").textContent =
    dashboardState.goal === "Weight loss" ? "AI target: gradual weekly reduction" : "AI target: steady body recomposition";
  $("[data-bmi-output]").textContent = dashboardState.bmi.toFixed(1);
  $("[data-bmi-note]").textContent =
    dashboardState.bmi < 18.5 ? "Lean-mass focus suggested" : dashboardState.bmi > 25 ? "Recomposition focus suggested" : "Healthy range";
  $("[data-calories-burned-output]").textContent = dashboardState.monthlyBurn.toLocaleString();
  $("[data-calories-burned-note]").textContent = `${dashboardState.days} training days/week estimate`;
  $("[data-streak-output]").textContent = `${dashboardState.streak} days`;
  $("[data-streak-note]").textContent = `Level ${level} ${dashboardState.experience.toLowerCase()} athlete`;
  $("[data-forecast-output]").textContent =
    dashboardState.goal === "Weight loss" ? "AI forecast -3%" : dashboardState.goal === "Mobility" ? "AI forecast +11%" : "AI forecast +7%";
  $("[data-profile-readiness]").textContent = "Updated";
  $("[data-dashboard-insight]").innerHTML =
    `<strong>${dashboardState.goal} insight:</strong> based on ${dashboardState.weight.toFixed(1)} kg, BMI ${dashboardState.bmi.toFixed(
      1
    )}, ${dashboardState.days} training days/week, and ${dashboardState.experience.toLowerCase()} experience, your dashboard now estimates ${dashboardState.monthlyBurn.toLocaleString()} calories burned per month and a ${dashboardState.streak}-day streak potential.`;
  drawCharts();
}

function buildSplit(goal, experience, days) {
  if (days <= 3) return goal === "Weight loss" ? "full-body metabolic circuits" : "full-body strength";
  if (experience === "Advanced") return "push, pull, legs, conditioning, mobility";
  return "upper, lower, cardio, full-body";
}

function initChat() {
  const form = $("[data-chat-form]");
  const input = $("input[name='prompt']", form);
  const windowEl = $("[data-chat-window]");
  const voiceButton = $("[data-voice-button]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    appendMessage("user", text);
    appendMessage("ai", createAiReply(text));
    input.value = "";
  });

  voiceButton.addEventListener("click", () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      appendMessage("ai", "Voice capture is not available in this browser. You can still type your request.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      input.value = event.results[0][0].transcript;
      input.focus();
    };
    recognition.start();
  });

  function appendMessage(type, text) {
    const div = document.createElement("div");
    div.className = `message ${type}`;
    div.textContent = text;
    windowEl.appendChild(div);
    windowEl.scrollTop = windowEl.scrollHeight;
  }
}

function createAiReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes("meal") || lower.includes("protein") || lower.includes("calorie")) {
    return "Aim for protein in every meal, high-fiber carbs around training, and 500ml water before workouts. I would start with a 10% calorie adjustment, then review weight trend after 14 days.";
  }
  if (lower.includes("pain") || lower.includes("injury")) {
    return "Reduce intensity today and avoid sharp pain. Use mobility, light range-of-motion, and consult a clinician if pain persists or changes your movement pattern.";
  }
  if (lower.includes("sleep") || lower.includes("stress") || lower.includes("tired")) {
    return "Today should be recovery biased: zone 2 cardio, mobility, nasal breathing, and no max-effort sets. Your next hard session can resume after sleep rebounds.";
  }
  return "Here is a smart session: 8-minute warm-up, 4 focused supersets, 8-minute conditioning finisher, then breath cooldown. Keep 1-2 reps in reserve and log RPE after each block.";
}

function initWorkoutGenerator() {
  $$("[data-workout-mode] button").forEach((button) => {
    button.addEventListener("click", () => {
      $$("[data-workout-mode] button").forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      selectedWorkoutMode = button.dataset.mode;
      buildRoutine();
    });
  });
  $("[data-build-workout]").addEventListener("click", buildRoutine);
  buildRoutine();
}

function buildRoutine() {
  const focus = $("[data-workout-focus]").value;
  const schedule = $("[data-workout-schedule]").value;
  const difficulty = $("[data-workout-difficulty]").value;
  const moves = workoutTemplates[focus];
  const count = schedule === "Daily" ? 1 : schedule === "Weekly" ? 5 : 6;
  const grid = $("[data-routine-grid]");
  grid.innerHTML = Array.from({ length: count }, (_, index) => {
    const isRest = schedule !== "Daily" && index === count - 1;
    const day = schedule === "Daily" ? "Today" : weeklyDays[index] || `Week ${index + 1}`;
    if (isRest) {
      return `<article class="routine-card"><h3>${day}</h3><p>Rest and recovery day</p><ul><li>Gentle full-body stretching</li><li>20-minute easy walk</li><li>Drink water and sleep on time</li></ul></article>`;
    }
    const reps = difficulty === "Advanced" ? "4 rounds" : difficulty === "Beginner" ? "2 easy rounds" : "3 rounds";
    return `<article class="routine-card"><h3>${day}</h3><p>${selectedWorkoutMode} ${focus.toLowerCase()} workout</p><ul>${moves
      .slice(0, 4)
      .map((move) => `<li>${move}: ${reps}</li>`)
      .join("")}</ul></article>`;
  }).join("");
}

function initExerciseLibrary() {
  const search = $("[data-exercise-search]");
  const muscle = $("[data-muscle-filter]");
  const equipment = $("[data-equipment-filter]");
  [search, muscle, equipment].forEach((control) => control.addEventListener("input", renderExercises));
  renderExercises();
}

function renderExercises() {
  const query = $("[data-exercise-search]").value.toLowerCase();
  const muscle = $("[data-muscle-filter]").value;
  const equipment = $("[data-equipment-filter]").value;
  const filtered = exercises.filter((exercise) => {
    const matchesSearch = exercise.name.toLowerCase().includes(query) || exercise.muscle.toLowerCase().includes(query);
    const matchesMuscle = muscle === "All" || exercise.muscle === muscle;
    const matchesEquipment = equipment === "All" || exercise.equipment === equipment;
    return matchesSearch && matchesMuscle && matchesEquipment;
  });
  $("[data-exercise-grid]").innerHTML = filtered
    .map(
      (exercise) => `<article class="exercise-card">
        <div class="media-thumb">${exercise.muscle}</div>
        <h3>${exercise.name}</h3>
        <p>${exercise.equipment} · ${exercise.difficulty}</p>
        <ul>${exercise.steps.map((step) => `<li>${step}</li>`).join("")}</ul>
        <p><strong>${exercise.cue}</strong></p>
      </article>`
    )
    .join("");
}

function initNutrition() {
  $$("[data-diet-tabs] button").forEach((button) => {
    button.addEventListener("click", () => {
      $$("[data-diet-tabs] button").forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      renderMealPlan(button.dataset.diet);
    });
  });
  $("[data-water-button]").addEventListener("click", () => {
    waterGlasses = Math.min(8, waterGlasses + 1);
    updateWater();
  });
  initFoodLookup();
  renderMealPlan("Balanced");
  updateWater();
}

function initFoodLookup() {
  const form = $("[data-food-form]");
  const input = $("input[name='food']", form);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const query = input.value.trim();
    const amount = Math.max(0.25, Number(formData.get("amount")) || 1);
    const unit = formData.get("unit") || "serving";
    if (!query) {
      renderFoodResult(null, "Type a food name first, for example chicken rice, banana, paneer, or oats.");
      return;
    }
    const result = scaleFood(findFood(query), amount, unit);
    renderFoodResult(result);
    showToast(`${result.name} nutrition analyzed.`);
  });
}

function scaleFood(food, amount, unit) {
  const grams = food.grams || 100;
  const factor = unit === "gram" ? amount / grams : amount;
  const serving =
    unit === "gram"
      ? `${formatAmount(amount)} grams (based on ${grams}g per ${food.serving})`
      : `${formatAmount(amount)} ${unit}${amount === 1 ? "" : "s"} (${food.serving}, approx. ${grams}g each)`;
  return {
    ...food,
    amount,
    unit,
    serving,
    calories: Math.round(food.calories * factor),
    protein: roundMacro(food.protein * factor),
    carbs: roundMacro(food.carbs * factor),
    fat: roundMacro(food.fat * factor)
  };
}

function roundMacro(value) {
  return Math.round(value * 10) / 10;
}

function formatAmount(value) {
  return Number.isInteger(value) ? String(value) : String(value).replace(/0+$/, "").replace(/\.$/, "");
}

function findFood(query) {
  const normalized = query.toLowerCase();
  const exact = foodDatabase.find((food) => food.keys.some((key) => normalized.includes(key)));
  if (exact) return exact;

  const proteinHint = /chicken|egg|fish|paneer|tofu|dal|lentil|protein|meat|salmon/.test(normalized);
  const carbHint = /rice|roti|bread|oats|banana|pasta|potato|noodle|quinoa/.test(normalized);
  const fatHint = /butter|cheese|oil|nuts|peanut|avocado|fried/.test(normalized);
  return {
    name: toTitleCase(query),
    serving: "estimated 1 serving",
    calories: 280 + (proteinHint ? 110 : 0) + (carbHint ? 120 : 0) + (fatHint ? 140 : 0),
    protein: proteinHint ? 24 : 8,
    carbs: carbHint ? 45 : 20,
    fat: fatHint ? 20 : 8,
    grams: 150,
    note: "This is an AI-style estimate. For exact values, use a weighed serving or nutrition label."
  };
}

function toTitleCase(text) {
  return text
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function renderFoodResult(food, message) {
  const result = $("[data-food-result]");
  if (!food) {
    result.innerHTML = `<h3>Food nutrition lookup</h3><p>${message}</p>`;
    return;
  }
  const maxMacro = Math.max(food.protein, food.carbs, food.fat, 1);
  result.innerHTML = `
    <h3>${food.name}</h3>
    <p>${food.serving} · ${food.note}</p>
    <div class="food-result-grid">
      <div><span>Calories</span><strong>${food.calories}</strong></div>
      <div><span>Protein</span><strong>${food.protein}g</strong></div>
      <div><span>Carbs</span><strong>${food.carbs}g</strong></div>
      <div><span>Fats</span><strong>${food.fat}g</strong></div>
    </div>
    <div class="food-macro-chart">
      <div><span>Protein</span><i style="--w:${(food.protein / maxMacro) * 100}%"></i><strong>${food.protein}g</strong></div>
      <div><span>Carbs</span><i style="--w:${(food.carbs / maxMacro) * 100}%"></i><strong>${food.carbs}g</strong></div>
      <div><span>Fats</span><i style="--w:${(food.fat / maxMacro) * 100}%"></i><strong>${food.fat}g</strong></div>
    </div>
  `;
}

function renderMealPlan(diet) {
  const current = meals[diet];
  $("[data-calories]").textContent = current.calories.toLocaleString();
  $("[data-macro-list]").innerHTML = current.macros
    .map(
      ([name, grams, percent]) => `<div class="macro-item">
        <div><span>${name}</span><span>${grams}g</span></div>
        <span class="macro-bar"><i style="--w:${percent}%"></i></span>
      </div>`
    )
    .join("");
  $("[data-meal-plan]").innerHTML = current.plan.map(([meal, food]) => `<div><strong>${meal}</strong><span>${food}</span></div>`).join("");
}

function updateWater() {
  $("[data-water-fill]").style.setProperty("--w", `${(waterGlasses / 8) * 100}%`);
}

function showToast(message) {
  const toast = $("[data-toast]");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function initCharts() {
  window.addEventListener("resize", drawCharts);
  drawCharts();
}

function initCameraLab() {
  const video = $("[data-camera-video]");
  const canvas = $("[data-pose-canvas]");
  const placeholder = $("[data-camera-placeholder]");
  const feedback = $("[data-form-feedback]");
  const startButton = $("[data-start-camera]");
  const scanButton = $("[data-run-form-scan]");
  const ctx = canvas.getContext("2d");

  startButton.addEventListener("click", async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      feedback.textContent = "Camera access is not available in this browser. Use Run Form Scan for a simulated posture check.";
      showToast("Camera unavailable in this browser.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      video.srcObject = stream;
      placeholder.classList.add("hidden");
      feedback.textContent = "Camera connected. Run a scan when you are in frame.";
      showToast("Camera connected.");
    } catch {
      feedback.textContent = "Camera permission was blocked. The simulated scan still works for demo feedback.";
      showToast("Camera permission blocked.");
    }
  });

  scanButton.addEventListener("click", () => {
    drawPoseOverlay(ctx, canvas);
    const score = 78 + Math.floor(Math.random() * 17);
    const cues = [
      "Keep shoulders stacked over wrists during push movements.",
      "Shift weight evenly through both feet and slow the eccentric phase.",
      "Brace before each rep and avoid rib flare at the top.",
      "Your left-right balance looks good; add ankle mobility before leg sessions."
    ];
    feedback.innerHTML = `<strong>Posture score: ${score}/100.</strong> ${cues[Math.floor(Math.random() * cues.length)]}`;
    showToast("AI form scan complete.");
  });
}

function drawPoseOverlay(ctx, canvas) {
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const points = [
    [180, 44],
    [132, 88],
    [228, 88],
    [118, 146],
    [242, 146],
    [154, 166],
    [206, 166],
    [142, 222],
    [218, 222]
  ];
  const lines = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [1, 5], [2, 6], [5, 6], [5, 7], [6, 8]];
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(65, 240, 194, 0.9)";
  lines.forEach(([a, b]) => {
    ctx.beginPath();
    ctx.moveTo(points[a][0], points[a][1]);
    ctx.lineTo(points[b][0], points[b][1]);
    ctx.stroke();
  });
  points.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#ffcf5a";
    ctx.fill();
  });
}

function initReportsAndReminders() {
  const reportButton = $("[data-generate-report]");
  const reportText = $("[data-report-text]");
  const reportStatus = $("[data-report-status]");
  const reminderButton = $("[data-set-reminder]");
  const reminderTime = $("[data-reminder-time]");
  const reminderStatus = $("[data-reminder-status]");

  reportButton.addEventListener("click", () => {
    reportStatus.textContent = "Generated";
    reportText.innerHTML =
      "<strong>This week:</strong> training consistency is up 14%, hydration reached 6/8 glasses on average, and recovery is stable. AI recommends one lower-body strength day, one zone 2 cardio day, and a lighter mobility session before the next high-intensity workout.";
    showToast("Weekly AI report generated.");
  });

  reminderButton.addEventListener("click", async () => {
    const time = reminderTime.value || "18:30";
    localStorage.setItem("astrafit-reminder", time);
    reminderStatus.textContent = `Set ${time}`;
    if ("Notification" in window && Notification.permission === "default") {
      await Notification.requestPermission().catch(() => "denied");
    }
    showToast(`Reminder set for ${time}.`);
  });

  const saved = localStorage.getItem("astrafit-reminder");
  if (saved) {
    reminderTime.value = saved;
    reminderStatus.textContent = `Set ${saved}`;
  }
}

function initIntegrations() {
  const result = $("[data-integration-result]");
  $$("[data-integration-grid] button").forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.toggle("connected");
      const connected = $$("[data-integration-grid] button.connected").map((item) => item.dataset.device);
      result.innerHTML = connected.length
        ? `<strong>Connected:</strong> ${connected.join(", ")}. Imported steps, sleep, heart rate, and recovery samples into today&apos;s dashboard.`
        : "Select a device to connect health metrics.";
      showToast(button.classList.contains("connected") ? `${button.dataset.device} connected.` : `${button.dataset.device} disconnected.`);
    });
  });
}

function initAiFeatureActions() {
  const output = $("[data-ai-output]");
  const insights = {
    goals: "<strong>Predictive goal:</strong> at your current trend, a realistic next milestone is +6% strength output and -1.2 kg body-weight change over 4 weeks.",
    injury: "<strong>Injury risk:</strong> moderate. Add hamstring mobility, reduce plyometric volume by 15%, and keep one full rest day this week.",
    mood: "<strong>Mood analysis:</strong> stress load looks elevated. AI recommends a lower-intensity session with breathwork and a 20-minute walk.",
    posture: "<strong>Posture score:</strong> run the webcam scan in the Exercise Library for visual feedback; current demo score estimate is 86/100."
  };
  $$("[data-ai-action]").forEach((button) => {
    button.addEventListener("click", () => {
      output.innerHTML = insights[button.dataset.aiAction];
      showToast("AI insight generated.");
    });
  });
}

function initCommunityActions() {
  const status = $("[data-community-status]");
  $("[data-join-challenge]").addEventListener("click", () => {
    status.innerHTML = "<strong>Challenge joined.</strong> You earned 150 XP and unlocked today&apos;s streak task: complete 20 minutes of movement.";
    showToast("Challenge joined. +150 XP.");
  });
  $("[data-share-progress]").addEventListener("click", async () => {
    const text = "I joined the AstraFit AI weekly challenge and logged my progress.";
    if (navigator.share) {
      await navigator.share({ title: "AstraFit AI", text }).catch(() => {});
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text).catch(() => {});
    }
    status.innerHTML = "<strong>Progress ready to share.</strong> Summary copied or opened in your device share sheet.";
    showToast("Progress share prepared.");
  });
}

function initAdminActions() {
  const log = $("[data-admin-log]");
  const messages = {
    users: "Synced 1,284 user profiles and refreshed their latest workout history.",
    content: "Published 3 AI-assisted blog drafts to the fitness content queue.",
    rules: "Updated recommendation rules for recovery, hydration, and beginner strength plans."
  };
  $$("[data-admin-action]").forEach((button) => {
    button.addEventListener("click", () => {
      log.textContent = messages[button.dataset.adminAction];
      showToast("Admin action completed.");
    });
  });
}

function drawCharts() {
  drawLineChart($("[data-line-chart]"), dashboardState.trend);
  drawDonutChart($("[data-donut-chart]"), dashboardState.split, dashboardState.splitLabel);
}

function getChartColors() {
  const styles = getComputedStyle(document.body);
  return {
    text: styles.getPropertyValue("--text").trim(),
    muted: styles.getPropertyValue("--muted").trim(),
    primary: styles.getPropertyValue("--primary").trim(),
    secondary: styles.getPropertyValue("--secondary").trim(),
    accent: styles.getPropertyValue("--accent").trim(),
    danger: styles.getPropertyValue("--danger").trim()
  };
}

function setupCanvas(canvas) {
  const parent = canvas.parentElement;
  const width = parent.clientWidth - 36;
  const height = Number(canvas.getAttribute("height"));
  canvas.width = width * devicePixelRatio;
  canvas.height = height * devicePixelRatio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext("2d");
  ctx.scale(devicePixelRatio, devicePixelRatio);
  return { ctx, width, height };
}

function drawLineChart(canvas, data) {
  const { ctx, width, height } = setupCanvas(canvas);
  const colors = getChartColors();
  ctx.clearRect(0, 0, width, height);
  const pad = 24;
  const max = Math.max(...data) + 10;
  const min = Math.min(...data) - 8;
  ctx.strokeStyle = "rgba(165,184,194,0.18)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i += 1) {
    const y = pad + ((height - pad * 2) / 3) * i;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(width - pad, y);
    ctx.stroke();
  }
  const points = data.map((value, index) => ({
    x: pad + (index / (data.length - 1)) * (width - pad * 2),
    y: height - pad - ((value - min) / (max - min)) * (height - pad * 2)
  }));
  const gradient = ctx.createLinearGradient(0, 0, width, 0);
  gradient.addColorStop(0, colors.primary);
  gradient.addColorStop(1, colors.secondary);
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  points.forEach((point, index) => (index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y)));
  ctx.stroke();
  points.forEach((point) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = colors.primary;
    ctx.fill();
  });
}

function drawDonutChart(canvas, data, label = "Balanced") {
  const { ctx, width, height } = setupCanvas(canvas);
  const colors = getChartColors();
  const palette = [colors.primary, colors.secondary, colors.accent, colors.danger, "rgba(165,184,194,0.55)"];
  const total = data.reduce((sum, value) => sum + value, 0);
  const cx = width / 2;
  const cy = height / 2;
  let start = -Math.PI / 2;
  ctx.clearRect(0, 0, width, height);
  data.forEach((value, index) => {
    const slice = (value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(width, height) / 2 - 22, start, start + slice);
    ctx.lineWidth = 26;
    ctx.strokeStyle = palette[index];
    ctx.stroke();
    start += slice;
  });
  ctx.fillStyle = colors.text;
  ctx.font = "800 24px Inter";
  ctx.textAlign = "center";
  ctx.fillText(label, cx, cy);
  ctx.fillStyle = colors.muted;
  ctx.font = "600 13px Inter";
  ctx.fillText("training load", cx, cy + 22);
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNav();
  initReveal();
  initHeroCanvas();
  initPlanForm();
  initChat();
  initWorkoutGenerator();
  initExerciseLibrary();
  initNutrition();
  initCharts();
  initCameraLab();
  initReportsAndReminders();
  initIntegrations();
  initAiFeatureActions();
  initCommunityActions();
  initAdminActions();
  registerServiceWorker();
});
