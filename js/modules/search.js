import { hideLoadingScreen, showLoadingScreen } from "../ui.js"

const searchByName = document.getElementById('searchByName')
const searchByLetter = document.getElementById('searchByLetter')


export async function getSearchByName(nameInput) {
    const url = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${nameInput}`, {
        method: 'GET'
    })
    const response = await url.json()
    const meals = response.meals
    return meals;
}

export function searchByNameEvent(){
    searchByName.addEventListener('input', async ()=>{
        const nameInput = searchByName.value.trim()  
        if(!nameInput){
           document.getElementById('searchByNameData').innerHTML = ``
           return;
        }
            showLoadingScreen()
           try {
            const searchName = await getSearchByName(nameInput)
            if(searchName){
                displaySearchMeals(searchName)
            }
           } catch (error) {
            console.log(error)
           }finally{
            setTimeout(()=>{
                hideLoadingScreen()
            }, 200)
           }
         
    })
}

export function displaySearchMeals(meals){

       if(!meals){
        document.getElementById("searchByNameData").innerHTML = `
        <h2 class = "alert alert-danger text-center">No meals found for </br> this area... 😢</h2>
        `
        return
    }


    let mealsContainer = ``
    meals.forEach((meal)=>{
        mealsContainer += `  <div class="col-md-3">
              <div class="meal position-relative overflow-hidden cursor-pointer p-2 text-black" data-mealId="${meal.idMeal}">
                <img class="w-100" src="${meal.strMealThumb}" alt="${meal.strMeal}">
               <div class="meal-layer d-flex align-items-center justify-content-center position-absolute text-black">
                            <h3>${meal.strMeal}</h3>
                        </div>
              </div>
            </div> `
    })
    document.getElementById('searchData').innerHTML = mealsContainer
}


export async function getSearchByLetter(letterInput){
    const url = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letterInput}`, {
        method: 'GET'
    })
    const response = await url.json()
    const meals = response.meals
    return meals;
}

export function displaySearchMealsByLetter(meals){
    let mealsContainer = ``;
    meals.forEach((meal)=>{
        mealsContainer += `  <div class="col-md-3">
              <div class="meal position-relative overflow-hidden cursor-pointer p-2 text-black" data-mealId="${meal.idMeal}">
                <img class="w-100" src="${meal.strMealThumb}" alt="${meal.strMeal}">
               <div class="meal-layer d-flex align-items-center justify-content-center position-absolute text-black">
                            <h3>${meal.strMeal}</h3>
                        </div>
              </div>
            </div> `
    })
    document.getElementById('searchData').innerHTML = mealsContainer
}

export function searchByLetterEvent(){
    searchByLetter.addEventListener('input', async ()=>{
        searchByLetter.value = searchByLetter.value.slice(0,1)
        let letterInput = searchByLetter.value.trim()
        
        if(!letterInput){
            document.getElementById('searchData').innerHTML = ``
            return;
        }
        letterInput = letterInput.charAt(0).toLowerCase()
        showLoadingScreen()
        try {
            const searchLetter = await getSearchByLetter(letterInput)
            if(searchLetter){
                displaySearchMealsByLetter(searchLetter)
            }
        } catch (error) {
            console.log(error)
        }
        finally{
            setTimeout(()=>{
                hideLoadingScreen()
            }, 200)
        }
    })
}