document.addEventListener('DOMContentLoaded', () => {
    fetchRecipes();
});

function fetchRecipes() {
    fetch('/api/recipes') // Ensure this says /api/recipes
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(recipes => {
            const container = document.getElementById('recipe-container'); // Make sure this ID matches your HTML
            container.innerHTML = ''; // Clear existing content

            recipes.forEach(recipe => {
                const card = document.createElement('div');
                card.className = 'recipe-card';
                card.innerHTML = `
                    <h3>${recipe.name}</h3>
                    <p><strong>Category:</strong> ${recipe.category}</p>
                    <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
                    <p><strong>Instructions:</strong> ${recipe.instructions}</p>
                `;

                // Safer deletion handling passing the exact ID
                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'delete-btn';
                deleteBtn.textContent = 'Delete';
                deleteBtn.onclick = () => deleteRecipe(recipe.id || recipe.recipeId);

                card.appendChild(deleteBtn);
                container.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Error fetching recipes:', error);
        });
}

function deleteRecipe(id) {
    if (!id) {
        alert('Error: Recipe ID is missing.');
        return;
    }

    if (confirm('Are you sure you want to delete this recipe?')) {
        fetch(`/api/recipes/${id}`, { method: 'DELETE' })
            .then(response => {
                if (response.ok) {
                    fetchRecipes(); // Reload recipes after successful deletion
                } else {
                    alert('Failed to delete recipe.');
                }
            })
            .catch(error => console.error('Error deleting recipe:', error));
    }
}