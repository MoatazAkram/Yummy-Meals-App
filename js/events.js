import { getMealDetails } from "./api.js"
import { showView } from "./ui.js"
import { displayMealDetails } from "./ui.js"
import { showLoadingScreen } from "./ui.js"
import { hideLoadingScreen } from "./ui.js"
import { getCategories } from "./modules/categories.js"
import { displayCategories } from "./modules/categories.js"
import { displayArea, getArea } from "./modules/area.js"
import { displayIngredients, getIngredients } from "./modules/ingredients.js"

const closeBtn = document.getElementById("closeBtn")
const openBtn = document.getElementById("openBtn")
const sideBar = document.getElementById("sideBar")
const navLinks = document.querySelectorAll(".nav-link")

export function toggleSidebar() {
   openBtn.addEventListener('click', ()=>{
    sideBar.classList.remove("closed")
    closeBtn.classList.remove("d-none")
    openBtn.classList.add("d-none")
   }) 
   closeBtn.addEventListener('click', ()=>{
    sideBar.classList.add("closed")
    closeBtn.classList.add("d-none")
    openBtn.classList.remove("d-none")
   })
}

export function searchLinkEvent(){
  navLinks.forEach(link => {
   link.addEventListener('click', async ()=>{
      
      const viewId = link.dataset.view
      const apiType = link.dataset.api

      sideBar.classList.add('closed')
      closeBtn.classList.add('d-none')
      openBtn.classList.remove('d-none')

      if(apiType === "categories" || apiType === "area" || apiType === "ingredients"){
         showLoadingScreen()
        try {
         if(apiType === "categories"){
            const data = await getCategories()
            displayCategories(data)
         }
         else if(apiType === "area"){
            const data = await getArea()
            displayArea(data)
         }
         else if(apiType === "ingredients"){
            const data = await getIngredients()
            displayIngredients(data)
         }
        } catch (error) {
         console.log(error);
         
        }finally{
         hideLoadingScreen()
        }
        
      }
       showView(viewId)
    
   })
  })
}

export function mealClickEvent(){
   document.addEventListener('click', async (e)=>{

      const meal = e.target.closest(".meal")
      if(meal){
         showLoadingScreen()
        try {
         const mealId = meal.dataset.mealid
         const data = await getMealDetails(mealId)
         displayMealDetails(data[0])
         showView("mealDetails")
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
