import { getCategories, getMealsByCategoryName, getMealDetailsById,getMealByName} from './api.js'
import { createCategoryCard, categoryIcons } from './category-card.js'
import { createMealCard} from './meal-card.js'
import { createMealModal, } from './meal-modal.js'


async function loadCategories() {
    try {
        const data = await getCategories()
        const { categories } = data
        const sidebar = document.getElementById('sidebar')

        for (let index = 0; index < categories.length; index++) {
            const { idCategory, strCategory } = categories[index]

            const card = createCategoryCard(
                idCategory,
                strCategory,
                loadMealsByCategoryName
            )

            sidebar.appendChild(card)
        }
    } catch (error) {
        console.error('Error loading categories:', error)
    }
}

async function loadMealsByCategoryName(name) {
    console.log('Buscando pratos de:', name)
    try {
        const result = await getMealsByCategoryName(name);

        if (!result) {
            return;
        }

        if (!result.meals) {
            return;
        }

        const { meals } = result;

        const cards = document.getElementById('meal-card');

        cards.innerHTML = '';

        for (let index = 0; index < meals.length; index++) {

            const {
                idMeal,
                strMeal,
                strMealThumb
            } = meals[index];
            const card = createMealCard(
                idMeal,
                strMeal,
                strMealThumb,
                loadMealDetailsById
            );

            cards.appendChild(card);
        }


    } catch (error) {
        console.error("Erro load categories...", error)
    }
}

async function loadMealDetailsById(mealId) {
    try {
        const result = await getMealDetailsById(mealId)

        if (!result || !result.meals) return

        const meal = result.meals[0]

        const container = document.getElementById('modal') 
        container.innerHTML = ''

        const modal = createMealModal(meal)
        container.appendChild(modal)
        modal.showModal()

    } catch (error) {
        console.error('Error loading meal details:', error)
    }
}

async function searchMeals() {
    const searchInput = document.getElementById('search-input');

    const searchValue = searchInput.value.trim();

    const cards = document.getElementById('meal-card');

    cards.innerHTML = '';

    if (!searchValue) {
        loadMealsByCategoryName('beef');
        return;
    }

    try {
        const result = await getMealByName(searchValue);

        if (!result || !result.meals) {
            cards.innerHTML = '<p>No meals found!</p>';
            return;
        }

        const { meals } = result;

        for (let index = 0; index < meals.length; index++) {

            const {
                idMeal,
                strMeal,
                strMealThumb
            } = meals[index];

            const card = createMealCard(
                idMeal,
                strMeal,
                strMealThumb,
                loadMealDetailsById
            );

            cards.appendChild(card);
        }

    } catch (error) {
        console.error('Error searching meals:', error);
    }
}
const searchInput = document.getElementById('search-input');

searchInput.addEventListener('input', searchMeals);

loadCategories();
loadMealsByCategoryName('beef')



