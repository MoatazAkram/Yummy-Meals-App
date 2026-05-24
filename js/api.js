export async function getMainMeals(){
    const url = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=', {
        method: 'GET'
    })

    const response = await url.json()
    const meals = response.meals
    console.log(meals);
    return meals
}

export async function getMealDetails(mealId){
    const url = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`, {
        method: 'GET'
    })
    const response = await url.json()
    const mealDetails = response.meals
    console.log(mealDetails);
    return mealDetails
}