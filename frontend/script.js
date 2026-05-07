const API_BASE_URL = "http://localhost:5050";

const recipeForm = document.getElementById("recipeForm");
const recipesList = document.getElementById("recipesList");

async function loadRecipes() {
  recipesList.innerHTML = "Loading recipes...";

  try {
    const response = await fetch(`${API_BASE_URL}/api/recipes`);
    const recipes = await response.json();

    recipesList.innerHTML = "";

    if (recipes.length === 0) {
      recipesList.innerHTML = "<p>No recipes yet.</p>";
      return;
    }

    recipes.forEach((recipe) => {
      const div = document.createElement("div");
      div.className = "recipe";

      div.innerHTML = `
        <h3>${recipe.title}</h3>
        <p><strong>Category:</strong> ${recipe.category}</p>
        <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
        <p><strong>Steps:</strong> ${recipe.steps}</p>
        ${recipe.imageUrl ? `<img src="${recipe.imageUrl}" alt="${recipe.title}" />` : ""}
        <button class="edit-btn" onclick="editRecipe('${recipe.id}')">Edit</button>
        <button class="delete-btn" onclick="deleteRecipe('${recipe.id}')">Delete</button>
      `;

      recipesList.appendChild(div);
    });
  } catch (error) {
    recipesList.innerHTML = `<p>Error loading recipes: ${error.message}</p>`;
  }
}

recipeForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData();
  formData.append("title", document.getElementById("title").value);
  formData.append("category", document.getElementById("category").value);
  formData.append("ingredients", document.getElementById("ingredients").value);
  formData.append("steps", document.getElementById("steps").value);

  const imageFile = document.getElementById("image").files[0];
  if (imageFile) {
    formData.append("image", imageFile);
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/recipes`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Failed to add recipe");
    }

    recipeForm.reset();
    loadRecipes();
  } catch (error) {
    alert(error.message);
  }
});

async function editRecipe(id) {
  const newTitle = prompt("Enter new recipe title:");
  const newCategory = prompt("Enter new category:");
  const newIngredients = prompt("Enter new ingredients:");
  const newSteps = prompt("Enter new cooking steps:");

  if (!newTitle || !newCategory || !newIngredients || !newSteps) {
    alert("Edit cancelled. All fields are required.");
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/recipes/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: newTitle,
        category: newCategory,
        ingredients: newIngredients,
        steps: newSteps,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to update recipe");
    }

    loadRecipes();
  } catch (error) {
    alert(error.message);
  }
}

async function deleteRecipe(id) {
  const confirmDelete = confirm("Are you sure you want to delete this recipe?");

  if (!confirmDelete) {
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/recipes/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete recipe");
    }

    loadRecipes();
  } catch (error) {
    alert(error.message);
  }
}

loadRecipes();