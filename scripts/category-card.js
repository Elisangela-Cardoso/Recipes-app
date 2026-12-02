export const categoryIcons = {
  Beef: "./assets/images/beef.svg",
  Chicken: "./assets/images/chicken.svg",
  Dessert: "./assets/images/dessert.svg",
  Lamb: "./assets/images/lamb.svg",
  Miscellaneous: "./assets/images/miscellaneous.svg",
  Pasta: "./assets/images/pasta.svg",
  Seafood: "./assets/images/seafood.svg",
  Pork: "./assets/images/pork.svg",
  Breakfast: "./assets/images/breakfast.svg",
  Vegetarian: "./assets/images/vegetarian.svg",
  Vegan: "./assets/images/vegan.svg",
  Starter: "./assets/images/starter.svg",
  Side: "./assets/images/side.svg",
  Goat: "./assets/images/goat.svg",
}

export function createCategoryCard(
    idCategory,
    strCategory,
    loadMealsByCategoryName
) {

    const card = document.createElement('div');

    card.setAttribute('id', idCategory);
    card.classList.add('category-item');

    const iconPath = categoryIcons[strCategory];

    card.innerHTML = `
        <img src="${iconPath}" alt="${strCategory}">
    `;

    card.addEventListener('click', () => {
        loadMealsByCategoryName(strCategory);
    });

    return card;
}
createCategoryCard()


