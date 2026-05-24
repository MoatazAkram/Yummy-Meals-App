import { getMainMeals } from "./api.js";
import { getMealDetails } from "./api.js";

const view = document.querySelectorAll(".view")
export function hideAllViews() {
    view.forEach(v => {
        v.classList.remove("active")
    })
}

export function showView(viewId) {
    hideAllViews()
    document.getElementById(viewId).classList.add("active")
}

export function displayMainMeals(meals){
    let mealsContainer = ``
    meals.forEach(meal => {
        mealsContainer += `   <div class="col-md-3">
                    <div class="meal position-relative overflow-hidden rounded-2 cursor-pointer" data-mealId="${meal.idMeal}">
                        <img class="w-100" src=${meal.strMealThumb} alt=${meal.strMeal}>
                        <div class="meal-layer d-flex align-items-center justify-content-center position-absolute text-black">
                            <h3>${meal.strMeal}</h3>
                        </div>
                    </div>
                </div> `
    })
    document.getElementById("rowData").innerHTML = mealsContainer
}

function getIngredients(mealDetails){
    let ingredients = []
    for(let i =0; i<=20; i++){
        const ingredient = mealDetails[`strIngredient${i}`]
        const measure = mealDetails[`strMeasure${i}`]
        if(ingredient && ingredient.trim() !== ''){
            ingredients.push(`${measure} ${ingredient}`)
        }
    }
    return ingredients;
}

export function displayMealDetails(mealDetails){

    const ingredients = getIngredients(mealDetails)

   let mealDetailsContainer = ` <div class="col-md-4">
            <img class="w-100 rounded-2" src=${mealDetails.strMealThumb} alt=${mealDetails.strMeal} />
            <h2>${mealDetails.strMeal}</h2>
          </div>
          <div class="col-md-8">
            <h2>Instructions</h2>
            <p>
             ${mealDetails.strInstructions}
            </p>
            <h3><span class="fw-bolder">Area :</span> ${mealDetails.strArea}</h3>
            <h3><span class="fw-bolder">Category :</span> ${mealDetails.strCategory}</h3>
            <h3>Recipes :</h3>
            <ul class = "list-unstyled d-flex flex-wrap">
               ${ingredients.map(ingredient => `<li class="alert alert-info m-2 p-1 fo-18">${ingredient}</li>`).join('')}
            </ul>
            <h3 class = "mb-3">Tags :</h3>
            <ul class = "d-flex list-unstyled gap-1 flex-wrap">
            ${mealDetails.strTags ? mealDetails.strTags.split(',').map(tag => `<li class="alert alert-danger m-1 p-1 fo-18">${tag}</li>`).join('') : ''}
            </ul>
            <a target="_blank" href = "${mealDetails.strSource}" class ="btn btn-success p-2">Source</a>
            <a target="_blank" href = "${mealDetails.strYoutube}" class ="btn btn-danger p-2">Youtube</a>
          </div> `

          document.getElementById('mealData').innerHTML = mealDetailsContainer
}


export function showLoadingScreen(){
    const loader = document.getElementById('loader')
    loader.classList.remove('d-none')
    loader.classList.add('d-flex')
    document.body.style.overflow = "hidden"
}

export function hideLoadingScreen(){
    const loader = document.getElementById('loader')
    loader.classList.add('d-none')
    loader.classList.remove('d-flex')
    document.body.style.overflow = "auto"
}