const meals = [
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "https://storage.googleapis.com/uxpilot-auth.appspot.com/c987e47793-062e728ad4ccc343589c.png",
    searchTerms: ["Carbonara", "Spaghetti Bolognese", "Pasta"],
    rating: 4.8,
    reviews: 234,
    level: "Easy",
    cuisine: "Italian",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta, diced",
      "4 large eggs",
      "100g pecorino romano, grated",
      "2 cloves garlic, minced",
      "Freshly ground black pepper",
      "Salt for the pasta water",
    ],
    instructions: [
      "Boil the spaghetti in salted water until al dente. Save a cup of pasta water.",
      "Fry the pancetta in a pan until crispy and golden.",
      "Whisk the eggs with the grated cheese and plenty of black pepper.",
      "Toss the hot pasta with the pancetta, then remove from heat.",
      "Quickly stir in the egg mixture, adding pasta water to make it creamy.",
      "Serve immediately with extra cheese on top.",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbs: "62g",
      fat: "18g",
      fiber: "3g",
      sodium: "680mg",
    },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Remove the pan from the heat before adding the eggs to avoid scrambling",
      "Save some pasta water to adjust the sauce texture",
      "Grind fresh black pepper right before serving",
    ],
  },
  {
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    searchTerms: ["Pizza Express Margherita", "Margherita", "Pizza"],
    rating: 4.9,
    reviews: 512,
    level: "Intermediate",
    cuisine: "Italian",
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Let the dough rest at room temperature for about an hour until it rises.",
      "Preheat the oven to its highest temperature with a baking tray inside.",
      "Mix the crushed tomatoes with garlic, olive oil, salt and pepper.",
      "Stretch the dough into a round base on a floured surface.",
      "Spread the sauce and top with torn mozzarella.",
      "Bake for 10 to 12 minutes until the crust is golden and the cheese bubbles.",
      "Finish with fresh basil, parmesan and a drizzle of olive oil.",
    ],
    nutrition: {
      calories: "720 kcal",
      protein: "32g",
      carbs: "88g",
      fat: "26g",
      fiber: "4g",
      sodium: "1100mg",
    },
    tips: [
      "Use a very hot oven for a crispy crust",
      "Pat the mozzarella dry so the pizza does not get soggy",
      "Add the basil after baking to keep it fresh and green",
      "Do not overload the pizza with toppings",
    ],
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    searchTerms: ["Big Mac", "Burger", "Beef Burger"],
    rating: 4.6,
    reviews: 421,
    level: "Easy",
    cuisine: "American",
    prepTime: 15,
    cookTime: 10,
    servings: 4,
    ingredients: [
      "500g ground beef",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "2 tomatoes, sliced",
      "1 red onion, sliced",
      "Pickles",
      "Salt and pepper to taste",
    ],
    instructions: [
      "Divide the beef into 4 equal portions and shape them into patties.",
      "Season both sides generously with salt and pepper.",
      "Grill or pan-fry the patties for 4 minutes on each side.",
      "Add the cheese in the last minute so it melts.",
      "Toast the buns lightly and assemble with lettuce, tomato, onion and pickles.",
    ],
    nutrition: {
      calories: "650 kcal",
      protein: "38g",
      carbs: "42g",
      fat: "35g",
      fiber: "2g",
      sodium: "920mg",
    },
    tips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor",
    ],
  },
  {
    name: "Classic Moussaka",
    description: "Layers of eggplant and spiced meat sauce topped with creamy béchamel",
    searchTerms: ["Moussaka", "Lamb"],
    rating: 4.7,
    reviews: 389,
    level: "Intermediate",
    cuisine: "Greek",
    prepTime: 60,
    cookTime: 45,
    servings: 6,
    ingredients: [
      "3 large eggplants",
      "500g ground lamb",
      "1 large onion, chopped",
      "3 cloves garlic, minced",
      "400g chopped tomatoes",
      "1 teaspoon cinnamon",
      "1 teaspoon dried oregano",
      "500ml béchamel sauce",
      "Parmesan cheese for topping",
      "Olive oil",
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden brown on top.",
      "Let it rest for 15 minutes before slicing and serving.",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "32g",
      carbs: "28g",
      fat: "36g",
      fiber: "6g",
      sodium: "740mg",
    },
    tips: [
      "Salting the eggplant removes bitterness and excess water",
      "Let the moussaka rest before cutting so the layers hold together",
      "Add a pinch of nutmeg to the béchamel for extra flavor",
      "Grill the eggplant instead of frying to keep it lighter",
    ],
  },
  {
    name: "Creamy Chicken Alfredo",
    description: "Tender chicken over fettuccine in a rich parmesan cream sauce",
    searchTerms: ["Chicken Alfredo Primavera", "Fettucine alfredo", "Chicken"],
    rating: 4.7,
    reviews: 356,
    level: "Easy",
    cuisine: "Italian",
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    ingredients: [
      "350g fettuccine",
      "2 chicken breasts, sliced",
      "250ml heavy cream",
      "60g butter",
      "100g parmesan, grated",
      "3 cloves garlic, minced",
      "Fresh parsley, chopped",
      "Salt and pepper to taste",
    ],
    instructions: [
      "Boil the fettuccine in salted water until al dente, then drain.",
      "Season the chicken and cook in a pan until golden and cooked through.",
      "Melt the butter in the same pan and sauté the garlic for one minute.",
      "Pour in the cream and simmer for 5 minutes until slightly thickened.",
      "Stir in the parmesan, add the pasta and chicken, and toss to coat.",
      "Top with parsley and extra parmesan before serving.",
    ],
    nutrition: {
      calories: "710 kcal",
      protein: "42g",
      carbs: "58g",
      fat: "34g",
      fiber: "3g",
      sodium: "810mg",
    },
    tips: [
      "Grate the parmesan fresh for a smoother sauce",
      "Keep the cream at a gentle simmer so it does not split",
      "Add a splash of pasta water if the sauce gets too thick",
      "Slice the chicken evenly so it cooks at the same pace",
    ],
  },
  {
    name: "Honey Teriyaki Salmon",
    description: "Glazed salmon fillets with a sweet and savory teriyaki sauce",
    searchTerms: ["Honey Teriyaki Salmon", "Salmon"],
    rating: 4.8,
    reviews: 298,
    level: "Easy",
    cuisine: "Japanese",
    prepTime: 50,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "2 salmon fillets",
      "3 tablespoons soy sauce",
      "2 tablespoons honey",
      "1 tablespoon rice vinegar",
      "2 cloves garlic, minced",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for topping",
      "Spring onions, sliced",
      "Steamed rice for serving",
    ],
    instructions: [
      "Whisk the soy sauce, honey, vinegar, garlic and ginger together.",
      "Marinate the salmon in half of the sauce for 30 minutes.",
      "Heat a pan with a little oil and cook the salmon skin side down for 5 minutes.",
      "Flip the fillets and cook for 3 more minutes.",
      "Pour in the remaining sauce and let it thicken into a glaze.",
      "Serve over rice with sesame seeds and spring onions.",
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "36g",
      carbs: "38g",
      fat: "26g",
      fiber: "1g",
      sodium: "890mg",
    },
    tips: [
      "Pat the salmon dry before cooking for a better sear",
      "Do not marinate longer than 30 minutes or the fish gets salty",
      "Cook the glaze on medium heat so the honey does not burn",
      "Serve right away while the glaze is glossy",
    ],
  },
];

const nutritionConfig = [
  { key: "calories", label: "Calories", icon: "fa-fire", cls: "ni-calories" },
  { key: "protein", label: "Protein", icon: "fa-dumbbell", cls: "ni-protein" },
  { key: "carbs", label: "Carbohydrates", icon: "fa-wheat-awn", cls: "ni-carbs" },
  { key: "fat", label: "Fat", icon: "fa-droplet", cls: "ni-fat" },
  { key: "fiber", label: "Fiber", icon: "fa-seedling", cls: "ni-fiber" },
  { key: "sodium", label: "Sodium", icon: "fa-cube", cls: "ni-sodium" },
];

const elements = {
  image: document.getElementById("mealImage"),
  rating: document.getElementById("mealRating"),
  reviews: document.getElementById("mealReviews"),
  prep: document.getElementById("mealPrep"),
  cook: document.getElementById("mealCook"),
  servings: document.getElementById("mealServings"),
  level: document.getElementById("mealLevel"),
  cuisine: document.getElementById("mealCuisine"),
  name: document.getElementById("mealName"),
  description: document.getElementById("mealDescription"),
  alert: document.getElementById("mealAlert"),
  panel: document.getElementById("tabPanel"),
  tabs: document.querySelectorAll(".tab"),
  tryBtn: document.getElementById("tryBtn"),
};

let currentIndex = -1;
let currentTab = "ingredients";
let imageToken = 0;

function buildPlaceholder(name) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb27a"/><stop offset="1" stop-color="#ff5a00"/></linearGradient></defs><rect width="900" height="1200" fill="url(#g)"/><text x="450" y="560" font-family="Arial, sans-serif" font-size="150" text-anchor="middle">🍽️</text><text x="450" y="700" font-family="Arial, sans-serif" font-size="46" font-weight="700" fill="#ffffff" text-anchor="middle">${name}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function testImage(url) {
  return new Promise((resolve) => {
    const probe = new Image();
    probe.onload = () => resolve(true);
    probe.onerror = () => resolve(false);
    probe.src = url;
  });
}

async function fetchThumb(term) {
  try {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(term)}`);
    const data = await response.json();
    if (data.meals && data.meals.length > 0) {
      return data.meals[0].strMealThumb;
    }
  } catch (error) {
    return null;
  }
  return null;
}

async function resolveImage(meal) {
  if (meal.resolvedImage) {
    return meal.resolvedImage;
  }
  if (meal.image && (await testImage(meal.image))) {
    meal.resolvedImage = meal.image;
    return meal.resolvedImage;
  }
  for (const term of meal.searchTerms) {
    const thumb = await fetchThumb(term);
    if (thumb && (await testImage(thumb))) {
      meal.resolvedImage = thumb;
      return meal.resolvedImage;
    }
  }
  meal.resolvedImage = buildPlaceholder(meal.name);
  return meal.resolvedImage;
}

function getRandomIndex() {
  if (meals.length === 1) {
    return 0;
  }
  let index = Math.floor(Math.random() * meals.length);
  while (index === currentIndex) {
    index = Math.floor(Math.random() * meals.length);
  }
  return index;
}

function renderIngredients(meal) {
  const items = meal.ingredients.map((item, i) => `<li><span class="num">${i + 1}</span>${item}</li>`).join("");
  return `<ul class="ingredients-list">${items}</ul>`;
}

function renderInstructions(meal) {
  const items = meal.instructions
    .map((item, i) => `<li><span class="step">${i + 1}</span><span>${item}</span></li>`)
    .join("");
  return `<ol class="instructions-list">${items}</ol>`;
}

function renderNutrition(meal) {
  const items = nutritionConfig
    .map(
      (config) => `
            <div class="nutrition-item">
                <div class="nutrition-left">
                    <span class="nutrition-icon ${config.cls}"><i class="fa-solid ${config.icon}"></i></span>
                    <span>${config.label}</span>
                </div>
                <strong>${meal.nutrition[config.key]}</strong>
            </div>
        `,
    )
    .join("");
  return `<div class="nutrition-grid">${items}</div>`;
}

function renderTips(meal) {
  const items = meal.tips.map((tip) => `<li><i class="fa-solid fa-circle-check"></i><span>${tip}</span></li>`).join("");
  return `<ul class="tips-list">${items}</ul>`;
}

function renderPanel() {
  const meal = meals[currentIndex];
  const renderers = {
    ingredients: renderIngredients,
    instructions: renderInstructions,
    nutrition: renderNutrition,
    tips: renderTips,
  };
  elements.panel.innerHTML = renderers[currentTab](meal);
}

function setActiveTab(tabName) {
  currentTab = tabName;
  elements.tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === tabName);
  });
  renderPanel();
}

function renderMeal() {
  const meal = meals[currentIndex];
  const token = ++imageToken;
  elements.image.style.opacity = "0";
  elements.image.alt = meal.name;
  resolveImage(meal).then((url) => {
    if (token === imageToken) {
      elements.image.src = url;
    }
  });
  elements.rating.textContent = meal.rating;
  elements.reviews.textContent = `(${meal.reviews} reviews)`;
  elements.prep.textContent = `${meal.prepTime} min`;
  elements.cook.textContent = `${meal.cookTime} min`;
  elements.servings.textContent = `${meal.servings} people`;
  elements.level.textContent = meal.level;
  elements.cuisine.textContent = meal.cuisine;
  elements.name.textContent = meal.name;
  elements.description.textContent = meal.description;
  elements.alert.classList.toggle("hidden", meal.prepTime <= 45);
  setActiveTab("ingredients");
}

function showRandomMeal() {
  currentIndex = getRandomIndex();
  renderMeal();
}

elements.tabs.forEach((tab) => {
  tab.addEventListener("click", () => setActiveTab(tab.dataset.tab));
});

elements.image.addEventListener("load", () => {
  elements.image.style.opacity = "1";
});

elements.image.addEventListener("error", () => {
  const placeholder = buildPlaceholder(meals[currentIndex].name);
  elements.image.src = placeholder;
});

elements.tryBtn.addEventListener("click", showRandomMeal);

showRandomMeal();

meals.forEach((meal) => resolveImage(meal));
