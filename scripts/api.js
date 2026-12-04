/**
 * Get all meals categories
 * 
 */
const url = 'https://www.themealdb.com/api/json/v1/1'

export async function getCategories() {
  try {
    const result = await fetch(`${url}/categories.php`)

    if (!result.ok) {
        throw new Error('Failed to fetch categories')
    }
    const data = await result.json()
    console.log(data)
    return data
  } catch (erro) {
    console.error("Error fetching categories:", erro)
    
  }
}

/**
 * Get meals by category name
 */
export async function getMealsByCategoryName(name) {
    try {
        const result = await fetch(`${url}/filter.php?c=${encodeURIComponent(name)}`);

        if (!result.ok) {
            throw new Error('Failed to fetch meals');
        }

        const data = await result.json()
        return data;
    } catch (error) {
        console.error('Error fetching meals:', error)
        return null
    }
}
/**
 * Get meals details
 */
export async function getMealDetailsById(idMeal) {   
    try {
        const result = await fetch(`${url}/lookup.php?i=${idMeal}`)

        if (!result.ok) {
            throw new Error('Failed to fetch meals');   
        }

        const data = await result.json()
        return data
    } catch (error) {
        console.error('Error seaching meals:', error)
        return null 
    }
}

/**
 * Get one or more meals by name (Search meal by name or caracter)
 */

export async function getMealByName(mealName) {
   try {
      const result = await fetch(`${url}/search.php?s=${encodeURIComponent(mealName)}`)

      if (!result.ok) {
        throw new Error("Failed to fetch name"); 
      }

      const data = await result.json()
      return data

   } catch (error) {
       console.error('Error seaching meals:', error)
       return null 
   }
}


