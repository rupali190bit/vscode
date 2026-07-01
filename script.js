const recipeForm = document.getElementById('recipe-form');
const nameInput = document.getElementById('recipe-name');
const descriptionInput = document.getElementById('recipe-description');
const recipesList = document.getElementById('recipes-list');

const recipes = [
  {
    id: crypto.randomUUID(),
    name: 'Spicy Mango Tacos',
    description: 'Grilled chicken, fresh mango salsa, cilantro, and lime crema wrapped in warm corn tortillas.',
    favorite: false
  },
  {
    id: crypto.randomUUID(),
    name: 'Herbed Quinoa Salad',
    description: 'A bright mix of quinoa, roasted vegetables, arugula, and lemon-herb dressing.',
    favorite: true
  },
  {
    id: crypto.randomUUID(),
    name: 'Chocolate Avocado Mousse',
    description: 'Silky dark chocolate mousse made with avocado, cocoa powder, and a hint of vanilla.',
    favorite: false
  }
];

function renderRecipes() {
  recipesList.innerHTML = '';

  if (recipes.length === 0) {
    const emptyState = document.createElement('p');
    emptyState.className = 'no-recipes';
    emptyState.textContent = 'No recipes yet. Add your first recipe to see it appear here.';
    recipesList.appendChild(emptyState);
    return;
  }

  const sortedRecipes = recipes.slice().sort((a, b) => Number(b.favorite) - Number(a.favorite));

  sortedRecipes.forEach((recipe) => {
    const item = document.createElement('article');
    item.className = 'recipe-item';

    const header = document.createElement('div');
    header.className = 'recipe-header';

    const title = document.createElement('h2');
    title.className = 'recipe-title';
    title.textContent = recipe.name;

    const actionGroup = document.createElement('div');
    actionGroup.className = 'recipe-actions';

    const favoriteButton = document.createElement('button');
    favoriteButton.className = `favorite-button${recipe.favorite ? ' active' : ''}`;
    favoriteButton.type = 'button';
    favoriteButton.innerHTML = recipe.favorite ? '★' : '☆';
    favoriteButton.title = recipe.favorite ? 'Unfavorite' : 'Mark as favorite';
    favoriteButton.setAttribute('aria-label', favoriteButton.title);
    favoriteButton.addEventListener('click', () => {
      toggleFavorite(recipe.id);
    });

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => {
      deleteRecipe(recipe.id);
    });

    actionGroup.appendChild(favoriteButton);
    actionGroup.appendChild(deleteButton);

    header.appendChild(title);
    header.appendChild(actionGroup);

    const description = document.createElement('p');
    description.className = 'recipe-description';
    description.textContent = recipe.description;

    item.appendChild(header);
    item.appendChild(description);
    recipesList.appendChild(item);
  });
}

function addRecipe(name, description) {
  recipes.unshift({
    id: crypto.randomUUID(),
    name,
    description,
    favorite: false
  });
  renderRecipes();
}

function toggleFavorite(id) {
  const recipe = recipes.find((recipe) => recipe.id === id);
  if (recipe) {
    recipe.favorite = !recipe.favorite;
    renderRecipes();
  }
}

function deleteRecipe(id) {
  const index = recipes.findIndex((recipe) => recipe.id === id);
  if (index !== -1) {
    recipes.splice(index, 1);
    renderRecipes();
  }
}

recipeForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!name || !description) {
    return;
  }

  addRecipe(name, description);
  recipeForm.reset();
  nameInput.focus();
});

window.addEventListener('DOMContentLoaded', () => {
  renderRecipes();
});
