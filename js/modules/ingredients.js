import { hideLoadingScreen, showLoadingScreen, showView } from "../ui.js";

export async function getIngredients(){
    const url = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list', {
        method : 'GET'
    })
    const response = await url.json()
    const ingredients = response.meals
    console.log(ingredients);
    return ingredients;
}
export function displayIngredients(ingredients){
    let ingredientsContainer = ``;
    ingredients.slice(0,20).forEach(ingredient =>{
             ingredientsContainer += `
            <div class="col-md-3">
            <div class="ingredient text-center text-light cursor-pointer rounded-2" data-ingredient = "${ingredient.strIngredient}">
              <i class="fa-solid fa-drumstick-bite fa-4x"></i>
              <h3>${ingredient.strIngredient}</h3>
              <p>${ingredient.strDescription ? ingredient.strDescription.split(" ").slice(0,20).join(" ") : ""}</p>
            </div>
          </div>
        ` 
    })
    document.getElementById('ingredientsData').innerHTML = ingredientsContainer
}

export async function getIngredientMeals(strIngredient){
    const url = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${strIngredient}`, {
        method : 'GET'
    })
    const response = await url.json()
    const ingredientMeals = response.meals
    console.log(ingredientMeals);
    return ingredientMeals;
}

export function displayIngredientMeals(ingredientMeals){
    let ingredientMealsContainer = ``;
    ingredientMeals.forEach(meal =>{
        ingredientMealsContainer += `   <div class="col-md-3">
            <div class="meal position-relative overflow-hidden cursor-pointer" data-mealId = "${meal.idMeal}">
              <img class="w-100" src="${meal.strMealThumb}" alt="${meal.strMeal}">
              <div class="meal-layer position-absolute d-flex align-items-center p-2 text-black">
                <h3>${meal.strMeal}</h3>
              </div>
            </div>
          </div> `
    })
    document.getElementById('ingredientMealsData').innerHTML = ingredientMealsContainer
}

export function ingredientMealsClickEvent(){
    document.addEventListener('click', async(e) => {
        const ingredient = e.target.closest('.ingredient')
        if(ingredient){
            showLoadingScreen()
            try {
            const ingredientName = ingredient.dataset.ingredient
            const ingredientMeals = await getIngredientMeals(ingredientName)
            displayIngredientMeals(ingredientMeals)
            showView("ingredientMealsView")
            } catch (error) {
                console.log(error);
                
            }finally{
                setTimeout(()=>{
                    hideLoadingScreen()
                }, 200)
            }
            
        }
    })
}