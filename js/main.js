import { searchLinkEvent, toggleSidebar } from "./events.js";
import { getMainMeals } from "./api.js";
import { displayMainMeals } from "./ui.js";
import { mealClickEvent } from "./events.js";
import { showLoadingScreen } from "./ui.js";
import {hideLoadingScreen} from "./ui.js"
import { getCategories } from "./modules/categories.js";
import { displayCategories } from "./modules/categories.js";
import { getCategoryMeals } from "./modules/categories.js";
import { categoryClickEvent } from "./modules/categories.js";
import { isNameValid, isEmailValid, isPhoneValid, setupValidation, isAgeValid, isPasswordValid, isRepasswordValid } from "./modules/contact.js";
import { enableSubmit } from "./modules/contact.js";
import { displayArea, getArea, getAreaMeals } from "./modules/area.js";
import { areaClickEvent } from "./modules/area.js";
import { displayIngredients, getIngredients, ingredientMealsClickEvent } from "./modules/ingredients.js";
import { getIngredientMeals } from "./modules/ingredients.js";
import { searchByNameEvent, searchByLetterEvent } from "./modules/search.js";

async function initApp(){
    toggleSidebar()
    searchLinkEvent()
    showLoadingScreen()
    const meals = await getMainMeals()
    hideLoadingScreen()
    displayMainMeals(meals)
    mealClickEvent()
    const categories = await getCategories()
    displayCategories(categories)
    getCategoryMeals()
    categoryClickEvent()
    setupValidation('nameInput', 'nameAlert', isNameValid)
    setupValidation('emailInput', 'emailAlert', isEmailValid)
    setupValidation('phoneInput', 'phoneAlert', isPhoneValid)
    setupValidation('ageInput', 'ageAlert', isAgeValid)
    setupValidation('passwordInput', 'passwordAlert', isPasswordValid)
    setupValidation('repasswordInput', 'repasswordAlert', (value)=>{
        const password = document.getElementById('passwordInput').value
        return isRepasswordValid(password, value)
    })
    const area = await getArea()
    displayArea(area)
    areaClickEvent()
    const ingredients = await getIngredients()
    displayIngredients(ingredients)
    getIngredientMeals()
    ingredientMealsClickEvent()
    searchByNameEvent()
    searchByLetterEvent()
}

initApp()