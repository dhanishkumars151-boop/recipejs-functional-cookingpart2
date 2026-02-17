// Recipe Data
const recipes = [
    { id: 1, title: "Classic Spaghetti Carbonara", time: 25, difficulty: "easy", description: "Creamy Italian pasta.", category: "pasta" },
    { id: 2, title: "Chicken Tikka Masala", time: 45, difficulty: "medium", description: "Spiced tomato curry.", category: "curry" },
    { id: 3, title: "Homemade Croissants", time: 180, difficulty: "hard", description: "Flaky French pastry.", category: "baking" },
    { id: 4, title: "Greek Salad", time: 15, difficulty: "easy", description: "Fresh vegetable salad.", category: "salad" },
    { id: 5, title: "Beef Wellington", time: 120, difficulty: "hard", description: "Beef wrapped in pastry.", category: "meat" },
    { id: 6, title: "Vegetable Stir Fry", time: 20, difficulty: "easy", description: "Quick veggie dish.", category: "vegetarian" },
    { id: 7, title: "Pad Thai", time: 30, difficulty: "medium", description: "Thai noodle dish.", category: "noodles" },
    { id: 8, title: "Margherita Pizza", time: 60, difficulty: "medium", description: "Classic Italian pizza.", category: "pizza" }
];

// DOM Elements
const recipeContainer = document.querySelector('#recipe-container');
const filterButtons = document.querySelectorAll('[data-filter]');
const sortButtons = document.querySelectorAll('[data-sort]');

// State
let currentFilter = "all";
let currentSort = "none";

// Create Recipe Card
const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
            </div>
            <p>${recipe.description}</p>
        </div>
    `;
};

// Render Recipes
const renderRecipes = (data) => {
    recipeContainer.innerHTML = data.map(createRecipeCard).join('');
};

// Filter Function (PURE)
const applyFilter = (data, filter) => {
    switch (filter) {
        case "easy":
        case "medium":
        case "hard":
            return data.filter(r => r.difficulty === filter);
        case "quick":
            return data.filter(r => r.time < 30);
        default:
            return data;
    }
};

// Sort Function (PURE)
const applySort = (data, sort) => {
    const copy = [...data];

    switch (sort) {
        case "name":
            return copy.sort((a, b) => a.title.localeCompare(b.title));
        case "time":
            return copy.sort((a, b) => a.time - b.time);
        default:
            return copy;
    }
};

// Update Display
const updateDisplay = () => {
    let result = applyFilter(recipes, currentFilter);
    result = applySort(result, currentSort);
    renderRecipes(result);
};

// Update Active Buttons
const updateActiveButtons = () => {
    filterButtons.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === currentFilter);
    });

    sortButtons.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.sort === currentSort);
    });
};

// Event Listeners
filterButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        currentFilter = e.target.dataset.filter;
        updateActiveButtons();
        updateDisplay();
    });
});

sortButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        currentSort = e.target.dataset.sort;
        updateActiveButtons();
        updateDisplay();
    });
});

// Initialize App
updateDisplay();
