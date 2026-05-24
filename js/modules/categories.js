import { showView } from "../ui.js";
import { showLoadingScreen } from "../ui.js";
import { hideLoadingScreen } from "../ui.js";
export async function getCategories(){
    const url = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php', {
        method: 'GET'
    })
    const response = await url.json()  
    const categories = response.categories
    console.log(categories);
    return categories;
}
export function displayCategories(categories){
    let categoriesContainer = ``
    categories.forEach(category => {
        categoriesContainer += `
          <div class="col-md-3">
           <div class="category rounded-2 overflow-hidden position-relative cursor-pointer" data-category = "${category.strCategory}">
            <img class="w-100" src="${category.strCategoryThumb}" alt="${category.strCategory}">
            <div class="category-layer text-center text-black position-absolute p-2">
              <h3>${category.strCategory}</h3>
              <p class="text-black">${category.strCategoryDescription.split(" ").slice(0, 20).join(" ")}</p>
            </div>
           </div>
          </div>
        `
    })
    document.getElementById('categoriesData').innerHTML = categoriesContainer;
}

export async function getCategoryMeals(strCategory){
    const url = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${strCategory}`, {
        method : 'GET'
    })
    const response = await url.json()
    const categoryMeals = response.meals
    console.log(categoryMeals);
    return categoryMeals;
}

export function displayCategoryMeals(categoryMeals){
   let categoryMealsContainer = ``
   
   categoryMeals.forEach(meal =>{
    categoryMealsContainer += `
        <div class="col-md-3">
            <div class="meal rounded-2 overflow-hidden cursor-pointer position-relative" data-mealId = "${meal.idMeal}">
              <img class="w-100" src="${meal.strMealThumb}" alt="${meal.strMeal}">
              <div class="meal-layer text-black d-flex align-items-center position-absolute">
                <h3>${meal.strMeal}</h3>
              </div>
            </div>
          </div>
    `
   })
   document.getElementById('categoryMealsData').innerHTML = categoryMealsContainer
}

export function categoryClickEvent(){
    document.addEventListener('click', async(e)=>{
        const category = e.target.closest(".category")
        if(category){
            showLoadingScreen()
          try {
            const categoryName = category.dataset.category
            const categoryMeals = await getCategoryMeals(categoryName)
            displayCategoryMeals(categoryMeals)
            showView("categoryMealsView")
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





