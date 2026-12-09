export const Icon = "./assets/images/room-service.svg"

export function createMealModal(meal) {
    const modal = document.getElementById('modal')

    let ingredients = ''

    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`]
        const measure = meal[`strMeasure${i}`]

        if (ingredient && ingredient.trim()) {
            ingredients += `<li>${measure || ''} ${ingredient}</li>`
        }
    }

    if (meal.strArea === null) {
        meal.strArea = ''
    }

    modal.innerHTML = `
        <div>
            <div class='meal-modal'>
                <div class='meal-modal__logo-container'>
                <img src="${Icon}" alt="" class="meal-modal__logo">
                <h4 class='meal-modal__logo-icon'>RECIPES</h4>
                </div>
                <div>
                <button class="modal-close">X</button>
                </div>
            </div>

            <div class='meal-modal__container'>
            <div class='content__image-container'>
                <h2 class='content__title'>${meal.strMeal}</h2>
                <p class='content__subtitle'>${meal.strCategory}. ${meal.strArea}</p>
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class='content__image'>
                <h4 class='content__subtitle--highlight'>Ingredients</h4>
                <ul class='content_ingredients'>${ ingredients } </ul>
            </div>

            <div class='meal-modal__text'>
                <h4 class='content__subtitle--highlight'>Instructions</h4>
                <p class='ingredients__text'>${meal.strInstructions}</p>
            </div>
            </div>
        </div>
    `

    modal.showModal()

    const closeButton = document.querySelector('.modal-close')

    closeButton.addEventListener('click', () => {
        modal.close()
        modal.innerHTML = ''
    })
    
    
}










