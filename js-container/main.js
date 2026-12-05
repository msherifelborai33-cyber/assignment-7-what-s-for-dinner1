const recipes = [
  {
    id: 1,
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    image: "images/chicken-tikka-masala.jpg",
    emoji: "🍛",
    color: "#ea580c",
    rating: 4.7,
    reviews: 389,
    difficulty: "Intermediate",
    cuisine: "Asian",
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Mix the chicken with the yogurt and half of the tikka masala paste. Cover and marinate for at least 30 minutes.",
      "Heat a splash of oil in a large pan over medium-high heat and sear the chicken for 5 minutes until lightly browned. Set aside.",
      "In the same pan, cook the onion for 5 minutes until soft and golden.",
      "Add the garlic and ginger and stir for 1 minute until fragrant.",
      "Stir in the remaining paste, then add the canned tomatoes and simmer for 10 minutes.",
      "Pour in the coconut cream, return the chicken to the pan and simmer for 10 more minutes until the sauce thickens.",
      "Season with salt, top with fresh cilantro and serve with warm naan or basmati rice."
    ],
    nutrition: { calories: 520, protein: 38, carbs: 16, fat: 34 },
    tips: [
      "Marinate the chicken overnight for the most tender, flavorful result.",
      "Blend the sauce before adding the chicken for a restaurant-smooth texture.",
      "Add a pinch of sugar if the tomatoes taste too acidic.",
      "A squeeze of lemon at the end brightens the whole dish."
    ]
  },
  {
    id: 2,
    name: "Spaghetti Carbonara",
    description: "Silky Roman pasta with crispy pork, egg and sharp pecorino",
    image: "images/spaghetti-carbonara.jpg",
    emoji: "🍝",
    color: "#eab308",
    rating: 4.8,
    reviews: 512,
    difficulty: "Intermediate",
    cuisine: "Italian",
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "400g spaghetti",
      "150g guanciale or pancetta, diced",
      "4 large egg yolks",
      "1 whole egg",
      "80g Pecorino Romano, finely grated",
      "2 teaspoons freshly cracked black pepper",
      "Salt for the pasta water"
    ],
    instructions: [
      "Bring a large pot of salted water to a boil and cook the spaghetti one minute less than the package says.",
      "Meanwhile, fry the guanciale in a cold pan over medium heat for about 8 minutes until crisp and golden.",
      "Whisk the egg yolks, whole egg, pecorino and black pepper together in a bowl.",
      "Scoop out a cup of pasta water, then drain the spaghetti.",
      "Toss the pasta with the guanciale in the pan, off the heat.",
      "Pour in the egg mixture with a splash of pasta water and toss quickly until creamy.",
      "Serve right away with extra pecorino and black pepper."
    ],
    nutrition: { calories: 640, protein: 28, carbs: 72, fat: 26 },
    tips: [
      "Take the pan off the heat before adding the eggs, or they will scramble.",
      "The starchy pasta water is what turns the eggs and cheese into a silky sauce.",
      "Grate the pecorino fresh. Pre-grated cheese does not melt as smoothly."
    ]
  },
  {
    id: 3,
    name: "Beef Tacos",
    description: "Seasoned ground beef in warm tortillas with fresh toppings",
    image: "images/beef-tacos.jpg",
    emoji: "🌮",
    color: "#16a34a",
    rating: 4.5,
    reviews: 276,
    difficulty: "Easy",
    cuisine: "Mexican",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g ground beef",
      "2 tablespoons taco seasoning",
      "8 small corn or flour tortillas",
      "1 cup shredded lettuce",
      "2 tomatoes, diced",
      "1 cup grated cheddar cheese",
      "1/2 cup sour cream",
      "1 lime, cut into wedges",
      "Fresh cilantro, chopped"
    ],
    instructions: [
      "Heat a large pan over medium-high heat and cook the beef for 7 to 8 minutes, breaking it up as it browns.",
      "Drain the excess fat from the pan.",
      "Stir in the taco seasoning with 1/4 cup of water and simmer for 3 to 4 minutes until thick.",
      "Warm the tortillas in a dry pan for about 20 seconds on each side.",
      "Fill each tortilla with beef, lettuce, tomato and cheese.",
      "Top with sour cream and cilantro and serve with lime wedges."
    ],
    nutrition: { calories: 430, protein: 26, carbs: 34, fat: 21 },
    tips: [
      "Warm the tortillas right before serving so they stay soft and do not crack.",
      "Add a spoon of salsa or sliced jalapeños for extra heat.",
      "Prep all the toppings first, so assembly takes only a minute."
    ]
  },
  {
    id: 4,
    name: "Koshari",
    description: "Egypt's beloved street food of rice, lentils and pasta with spicy tomato sauce",
    image: "images/koshari.jpg",
    emoji: "🍲",
    color: "#b45309",
    rating: 4.9,
    reviews: 842,
    difficulty: "Intermediate",
    cuisine: "Egyptian",
    prepTime: 25,
    cookTime: 50,
    servings: 6,
    ingredients: [
      "1 cup brown lentils",
      "1 cup short-grain rice",
      "250g elbow macaroni",
      "1/2 cup vermicelli, broken",
      "400g canned chickpeas, drained",
      "3 large onions, thinly sliced",
      "2 cups tomato sauce",
      "4 cloves garlic, minced",
      "2 tablespoons white vinegar",
      "1 teaspoon ground cumin"
    ],
    instructions: [
      "Simmer the lentils in water for 20 to 25 minutes until just tender, then drain.",
      "Fry the sliced onions in oil over medium heat for 20 to 25 minutes until deep golden and crispy. Set aside and keep the oil.",
      "Toast the vermicelli in a little oil until golden, add the rice and 2 cups of water with salt, and cook covered for 15 minutes.",
      "Boil the macaroni until al dente and drain.",
      "For the sauce, cook the garlic in some of the onion oil, add the tomato sauce, cumin and vinegar, and simmer for 15 minutes.",
      "Layer the rice, lentils, macaroni and chickpeas on a plate and pour the hot tomato sauce over them.",
      "Top with crispy onions and serve with garlic vinegar and hot chili sauce."
    ],
    nutrition: { calories: 560, protein: 20, carbs: 98, fat: 10 },
    tips: [
      "Pat the sliced onions dry and fry them in batches for extra crunch.",
      "Keep each component separate until serving so nothing turns mushy.",
      "Mix crushed garlic, vinegar and a little water for a classic daqqa dressing."
    ]
  },
  {
    id: 5,
    name: "Grilled Lemon Herb Salmon",
    description: "Juicy salmon fillets with bright lemon, garlic and fresh herbs",
    image: "images/grilled-salmon.jpg",
    emoji: "🐟",
    color: "#0ea5e9",
    rating: 4.6,
    reviews: 318,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "4 salmon fillets (about 170g each)",
      "3 tablespoons olive oil",
      "2 lemons (1 juiced, 1 sliced)",
      "3 cloves garlic, minced",
      "1 tablespoon fresh dill, chopped",
      "1 tablespoon fresh parsley, chopped",
      "1 teaspoon paprika",
      "Salt and black pepper"
    ],
    instructions: [
      "Whisk the olive oil, lemon juice, garlic, dill, parsley, paprika, salt and pepper in a bowl.",
      "Coat the salmon with the marinade and let it rest for 10 minutes.",
      "Heat a grill or grill pan over medium-high heat and oil it lightly.",
      "Cook the salmon for 4 to 5 minutes on each side until it flakes easily.",
      "Top with lemon slices, rest for 2 minutes and serve."
    ],
    nutrition: { calories: 410, protein: 38, carbs: 3, fat: 27 },
    tips: [
      "Do not marinate for more than 30 minutes, the lemon juice starts to cook the fish.",
      "Let the salmon sit at room temperature for 10 minutes before grilling for even cooking.",
      "Serve with roasted vegetables or a simple couscous salad."
    ]
  },
  {
    id: 6,
    name: "Chicken Shawarma",
    description: "Juicy spiced chicken wrapped in warm pita with garlic sauce",
    image: "images/chicken-shawarma.jpg",
    emoji: "🌯",
    color: "#d97706",
    rating: 4.8,
    reviews: 467,
    difficulty: "Intermediate",
    cuisine: "Middle Eastern",
    prepTime: 20,
    cookTime: 25,
    servings: 4,
    ingredients: [
      "700g boneless chicken thighs",
      "1/2 cup plain yogurt",
      "3 tablespoons lemon juice",
      "4 cloves garlic, crushed",
      "2 tablespoons shawarma spice mix",
      "2 tablespoons olive oil",
      "4 pita breads",
      "2 tomatoes, sliced",
      "1 cup cucumber and pickles, sliced",
      "1/2 cup garlic sauce or tahini"
    ],
    instructions: [
      "Mix the yogurt, lemon juice, garlic, spice mix and olive oil, then coat the chicken. Marinate for at least 2 hours.",
      "Heat the oven to 220°C and spread the chicken on a lined tray.",
      "Roast for 20 to 25 minutes until charred at the edges and cooked through.",
      "Rest the chicken for 5 minutes, then slice it thinly.",
      "Warm the pita breads and spread them with garlic sauce.",
      "Add the chicken, tomatoes, cucumber and pickles, roll tightly and toast the wrap in a pan until golden."
    ],
    nutrition: { calories: 590, protein: 42, carbs: 48, fat: 24 },
    tips: [
      "Chicken thighs stay juicier than breast, so use them if you can.",
      "Finish the chicken under the grill for the last 3 minutes for crispy edges.",
      "Toasting the rolled wrap makes it easy to hold and gives it a crunch."
    ]
  },
  {
    id: 7,
    name: "Vegetable Stir Fry",
    description: "Crisp colorful vegetables in a quick garlic ginger soy sauce",
    image: "images/vegetable-stir-fry.jpg",
    emoji: "🥦",
    color: "#22c55e",
    rating: 4.4,
    reviews: 193,
    difficulty: "Easy",
    cuisine: "Asian",
    prepTime: 10,
    cookTime: 10,
    servings: 3,
    ingredients: [
      "1 head of broccoli, cut into florets",
      "2 carrots, thinly sliced",
      "1 red bell pepper, sliced",
      "1 cup snap peas",
      "3 cloves garlic, minced",
      "1 tablespoon fresh ginger, grated",
      "3 tablespoons soy sauce",
      "1 tablespoon sesame oil",
      "1 teaspoon cornstarch mixed with 2 tablespoons water",
      "2 tablespoons vegetable oil",
      "Sesame seeds for garnish"
    ],
    instructions: [
      "Mix the soy sauce, sesame oil and cornstarch slurry in a small bowl.",
      "Heat the vegetable oil in a wok over high heat until it just starts to smoke.",
      "Add the carrots and broccoli and stir-fry for 3 minutes.",
      "Add the bell pepper and snap peas and cook for 2 more minutes.",
      "Add the garlic and ginger and stir for 30 seconds.",
      "Pour in the sauce, toss until glossy and thick, and top with sesame seeds."
    ],
    nutrition: { calories: 220, protein: 7, carbs: 24, fat: 11 },
    tips: [
      "Cut all vegetables to a similar size so they cook evenly.",
      "Keep the heat high and do not crowd the pan, or the vegetables will steam instead of sear.",
      "Add cooked chicken, shrimp or tofu to turn it into a full meal."
    ]
  },
  {
    id: 8,
    name: "Margherita Pizza",
    description: "Classic pizza with tomato, fresh mozzarella and basil",
    image: "images/margherita-pizza.jpg",
    emoji: "🍕",
    color: "#dc2626",
    rating: 4.7,
    reviews: 601,
    difficulty: "Intermediate",
    cuisine: "Italian",
    prepTime: 25,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g pizza dough",
      "1 cup crushed San Marzano tomatoes",
      "250g fresh mozzarella, torn",
      "A handful of fresh basil leaves",
      "2 tablespoons extra virgin olive oil",
      "2 cloves garlic, minced",
      "Semolina or flour for dusting",
      "Salt"
    ],
    instructions: [
      "Place a baking tray in the oven and heat it to its highest temperature, about 250°C, for 30 minutes.",
      "Mix the crushed tomatoes with the garlic, a pinch of salt and 1 tablespoon of olive oil.",
      "Divide the dough in half and stretch each piece into a 30cm round on a floured surface.",
      "Spread a thin layer of sauce over each base, leaving a border for the crust.",
      "Scatter the torn mozzarella on top.",
      "Slide the pizza onto the hot tray and bake for 8 to 12 minutes until the crust is blistered.",
      "Finish with fresh basil and a drizzle of olive oil."
    ],
    nutrition: { calories: 480, protein: 20, carbs: 62, fat: 16 },
    tips: [
      "Pat the mozzarella dry so the pizza does not turn soggy.",
      "A very hot oven and a preheated tray give the crispy, airy crust.",
      "Add the basil after baking so it stays bright and fragrant."
    ]
  }
];

const nutrients = [
  { key: "calories", label: "Calories", unit: "kcal", daily: 2000, icon: "fa-fire", color: "#f97316" },
  { key: "protein", label: "Protein", unit: "g", daily: 50, icon: "fa-drumstick-bite", color: "#ef4444" },
  { key: "carbs", label: "Carbs", unit: "g", daily: 275, icon: "fa-wheat-awn", color: "#eab308" },
  { key: "fat", label: "Fat", unit: "g", daily: 78, icon: "fa-droplet", color: "#3b82f6" }
];

const STORAGE_SAVED = "wfd-saved";
const STORAGE_HISTORY = "wfd-history";
const MAX_HISTORY = 10;

const recipeCard = document.getElementById("recipeCard");
const recipeMedia = document.getElementById("recipeMedia");
const recipeEmoji = document.getElementById("recipeEmoji");
const recipeImage = document.getElementById("recipeImage");
const recipeRating = document.getElementById("recipeRating");
const recipeReviews = document.getElementById("recipeReviews");
const prepTime = document.getElementById("prepTime");
const cookTime = document.getElementById("cookTime");
const servings = document.getElementById("servings");
const recipeLevel = document.getElementById("recipeLevel");
const recipeCuisine = document.getElementById("recipeCuisine");
const recipeTitle = document.getElementById("recipeTitle");
const recipeDesc = document.getElementById("recipeDesc");
const timeAlert = document.getElementById("timeAlert");
const timeAlertIcon = document.getElementById("timeAlertIcon");
const timeAlertTitle = document.getElementById("timeAlertTitle");
const timeAlertText = document.getElementById("timeAlertText");
const ingredientList = document.getElementById("ingredientList");
const stepList = document.getElementById("stepList");
const nutritionGrid = document.getElementById("nutritionGrid");
const tipList = document.getElementById("tipList");
const firstTab = document.querySelector('#recipeTabs [data-bs-target="#tab-ingredients"]');

const saveBtn = document.getElementById("saveBtn");
const shareBtn = document.getElementById("shareBtn");
const tryBtn = document.getElementById("tryBtn");
const savedBtn = document.getElementById("savedBtn");
const savedCount = document.getElementById("savedCount");
const historyBtn = document.getElementById("historyBtn");
const clearHistoryBtn = document.getElementById("clearHistory");
const clearSavedBtn = document.getElementById("clearSaved");

const listPanel = document.getElementById("listPanel");
const listTitle = document.getElementById("listTitle");
const listBody = document.getElementById("listBody");
const toastEl = document.getElementById("toast");
const toastBody = document.getElementById("toastBody");

let currentRecipe = null;
let savedIds = loadList(STORAGE_SAVED);
let historyIds = loadList(STORAGE_HISTORY);

function loadList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function storeList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (error) {
    return;
  }
}

function findRecipeById(id) {
  return recipes.find(function (recipe) {
    return recipe.id === id;
  });
}

function getRandomRecipe() {
  let recipe;

  do {
    const randomIndex = Math.floor(Math.random() * recipes.length);
    recipe = recipes[randomIndex];
  } while (currentRecipe && recipe.id === currentRecipe.id && recipes.length > 1);

  return recipe;
}

function showToast(message) {
  toastBody.textContent = message;
  bootstrap.Toast.getOrCreateInstance(toastEl).show();
}

function updateTimeAlert(totalTime) {
  timeAlert.classList.remove("is-long", "is-quick");

  if (totalTime > 45) {
    timeAlert.classList.add("is-long");
    timeAlert.classList.remove("d-none");
    timeAlertIcon.className = "fa-solid fa-triangle-exclamation";
    timeAlertTitle.textContent = "Extended Preparation Time";
    timeAlertText.textContent = "This recipe requires more than 45 minutes to prepare. Plan accordingly!";
  } else if (totalTime <= 30) {
    timeAlert.classList.add("is-quick");
    timeAlert.classList.remove("d-none");
    timeAlertIcon.className = "fa-solid fa-bolt";
    timeAlertTitle.textContent = "Quick Meal";
    timeAlertText.textContent = "Ready in " + totalTime + " minutes. Perfect for a busy evening!";
  } else {
    timeAlert.classList.add("d-none");
  }
}

function updateSaveButton() {
  const isSaved = currentRecipe !== null && savedIds.includes(currentRecipe.id);

  saveBtn.classList.toggle("is-saved", isSaved);
  saveBtn.setAttribute("aria-pressed", String(isSaved));
  saveBtn.querySelector("i").className = isSaved ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark";

  savedCount.textContent = savedIds.length;
  savedCount.classList.toggle("d-none", savedIds.length === 0);
}

function addToHistory(recipe) {
  historyIds = historyIds.filter(function (id) {
    return id !== recipe.id;
  });
  historyIds.unshift(recipe.id);
  historyIds = historyIds.slice(0, MAX_HISTORY);
  storeList(STORAGE_HISTORY, historyIds);
}

function renderRecipe(recipe) {
  const totalTime = recipe.prepTime + recipe.cookTime;

  document.title = recipe.name + " | What's For Dinner";

  recipeMedia.style.setProperty("--tint", recipe.color);
  recipeEmoji.textContent = recipe.emoji;
  recipeImage.classList.remove("d-none");
  recipeImage.src = recipe.image;
  recipeImage.alt = recipe.name;

  recipeRating.textContent = recipe.rating;
  recipeReviews.textContent = "(" + recipe.reviews.toLocaleString() + " reviews)";
  prepTime.textContent = recipe.prepTime + " min";
  cookTime.textContent = recipe.cookTime + " min";
  servings.textContent = recipe.servings + " people";

  recipeLevel.textContent = recipe.difficulty;
  recipeLevel.classList.toggle("is-hard", recipe.difficulty === "Hard");
  recipeCuisine.textContent = recipe.cuisine;
  recipeTitle.textContent = recipe.name;
  recipeDesc.textContent = recipe.description;

  updateTimeAlert(totalTime);

  ingredientList.innerHTML = recipe.ingredients
    .map(function (item) {
      return "<li>" + item + "</li>";
    })
    .join("");

  stepList.innerHTML = recipe.instructions
    .map(function (step) {
      return "<li>" + step + "</li>";
    })
    .join("");

  nutritionGrid.innerHTML = nutrients
    .map(function (nutrient) {
      const value = recipe.nutrition[nutrient.key];
      const percent = Math.round((value / nutrient.daily) * 100);

      return (
        '<div class="col-6"><div class="nutri-card">' +
        '<div class="nutri-top"><span><i class="fa-solid ' + nutrient.icon + '" style="color:' + nutrient.color + '"></i>' + nutrient.label + "</span>" +
        "<strong>" + value + " " + nutrient.unit + "</strong></div>" +
        '<div class="nutri-bar"><span style="width:' + Math.min(percent, 100) + "%;background:" + nutrient.color + '"></span></div>' +
        "<small>" + percent + "% of daily value</small>" +
        "</div></div>"
      );
    })
    .join("");

  tipList.innerHTML = recipe.tips
    .map(function (tip) {
      return '<li><i class="fa-solid fa-lightbulb"></i><span>' + tip + "</span></li>";
    })
    .join("");

  firstTab.click();
  updateSaveButton();
}

function showRecipe(recipe, animate) {
  currentRecipe = recipe;
  addToHistory(recipe);

  if (!animate) {
    renderRecipe(recipe);
    return;
  }

  recipeCard.classList.add("is-swapping");

  setTimeout(function () {
    renderRecipe(recipe);
    recipeCard.classList.remove("is-swapping");
  }, 220);
}

function toggleSaved() {
  if (savedIds.includes(currentRecipe.id)) {
    savedIds = savedIds.filter(function (id) {
      return id !== currentRecipe.id;
    });
    showToast("Removed from your saved recipes");
  } else {
    savedIds.unshift(currentRecipe.id);
    showToast("Saved to your recipes");
  }

  storeList(STORAGE_SAVED, savedIds);
  updateSaveButton();
}

async function shareRecipe() {
  const text = currentRecipe.name + " - " + currentRecipe.description;

  if (navigator.share) {
    try {
      await navigator.share({ title: currentRecipe.name, text: text, url: location.href });
      return;
    } catch (error) {
      if (error.name === "AbortError") {
        return;
      }
    }
  }

  try {
    await navigator.clipboard.writeText(text + "\n" + location.href);
    showToast("Recipe copied to your clipboard");
  } catch (error) {
    showToast("Sorry, sharing is not available here");
  }
}

function renderRecipeList(ids, emptyText) {
  const items = ids.map(findRecipeById).filter(Boolean);

  if (items.length === 0) {
    listBody.innerHTML = '<p class="empty-state"><i class="fa-solid fa-utensils"></i>' + emptyText + "</p>";
    return;
  }

  listBody.innerHTML = items
    .map(function (recipe) {
      return (
        '<button type="button" class="list-item" data-id="' + recipe.id + '" style="--tint:' + recipe.color + '">' +
        '<span class="list-thumb">' + recipe.emoji + "</span>" +
        '<span class="list-info"><strong>' + recipe.name + "</strong>" +
        "<small>" + recipe.cuisine + " &bull; " + (recipe.prepTime + recipe.cookTime) + " min</small></span>" +
        '<i class="fa-solid fa-chevron-right"></i></button>'
      );
    })
    .join("");
}

function openPanel(title, ids, emptyText) {
  listTitle.textContent = title;
  renderRecipeList(ids, emptyText);
  bootstrap.Offcanvas.getOrCreateInstance(listPanel).show();
}

recipeImage.onerror = function () {
  recipeImage.classList.add("d-none");
};

tryBtn.addEventListener("click", function () {
  showRecipe(getRandomRecipe(), true);
});

saveBtn.addEventListener("click", toggleSaved);
shareBtn.addEventListener("click", shareRecipe);

savedBtn.addEventListener("click", function () {
  openPanel("Saved Recipes", savedIds, "You have not saved any recipes yet.");
});

historyBtn.addEventListener("click", function () {
  openPanel("Recently Suggested", historyIds, "Your suggestions will show up here.");
});

listBody.addEventListener("click", function (event) {
  const item = event.target.closest(".list-item");

  if (!item) {
    return;
  }

  const recipe = findRecipeById(Number(item.dataset.id));

  if (recipe) {
    bootstrap.Offcanvas.getOrCreateInstance(listPanel).hide();
    showRecipe(recipe, true);
  }
});

clearHistoryBtn.addEventListener("click", function () {
  historyIds = [];
  storeList(STORAGE_HISTORY, historyIds);
  showToast("History cleared");
});

clearSavedBtn.addEventListener("click", function () {
  savedIds = [];
  storeList(STORAGE_SAVED, savedIds);
  updateSaveButton();
  showToast("Saved recipes cleared");
});

showRecipe(getRandomRecipe(), false);