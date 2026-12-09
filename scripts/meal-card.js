export function createMealCard(
     idMeal,
     strMeal,
     strMealThumb,
     createMealModal
) {

     const card = document.createElement('div');

     card.setAttribute('id', idMeal);

     card.innerHTML = `
        <div class="meal-card__image-container">
            <div class="meal-card__image">
                <img src="${strMealThumb}" alt="${strMeal}">
                <p>${strMeal}</p>
            </div>
        </div>
    `;

     const image = card.querySelector('img');

     image.addEventListener('click', () => {
          createMealModal(idMeal);
     });


     return card;
}





















