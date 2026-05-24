import { hideLoadingScreen, showLoadingScreen, showView } from "../ui.js";

export async function getArea(){
    const url = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list', {
        method : 'GET'
    })
    const response = await url.json()
    const area = response.meals;
    console.log(area);
    return area;
}
export function displayArea(area){
    let areaContainer = ``;
    area.forEach(country => {
        areaContainer += `
          <div class="col-md-3">
            <div class="area cursor-pointer text-center text-light border-2" data-area = "${country.strArea}">
            <i class="fa-solid fa-house-laptop fa-4x pb-2"></i>
            <h3>${country.strArea}</h3>
            </div>
          </div>
        `
    })
    document.getElementById('areaData').innerHTML = areaContainer
}

export async function getAreaMeals(strArea){
    const url = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${strArea}`, {
        method: 'GET'
    })
    const response = await url.json()
    const areaMeals = response.meals;
    console.log(areaMeals);
    return areaMeals;
}

export function displayAreaMeals(areaMeals){

    if(!areaMeals){
        document.getElementById("areaMealsData").innerHTML = `
        <h2 class = "alert alert-danger text-center">No meals found for </br> this area... 😢</h2>
        `
        return
    }

    let areaMealsContainer = ``
    areaMeals.forEach(meal => {
        areaMealsContainer += `
          <div class="col-md-3">
            <div class="meal position-relative rounded-2 overflow-hidden cursor-pointer" data-mealId = "${meal.idMeal}">
              <img class = "w-100" src="${meal.strMealThumb}" alt="${meal.strMeal}">
              <div class="meal-layer position-absolute d-flex align-items-center">
                <h3>${meal.strMeal}</h3>
              </div>
            </div>
          </div>
        `
    })
    document.getElementById('areaMealsData').innerHTML = areaMealsContainer
}

export function areaClickEvent(){
    document.addEventListener('click', async (e)=>{
        const area = e.target.closest('.area')
        if(area){
         showLoadingScreen()
         try {
            const areaName = area.dataset.area
            const areaMeals = await getAreaMeals(areaName)
            displayAreaMeals(areaMeals)
            showView("areaMealsView")
            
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