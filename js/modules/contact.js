
export function isNameValid(value){
    const regex = /^[a-zA-Z]{1,}$/
    return regex.test(value.trim())
}
export function isEmailValid(value){
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(value.trim())
}

export function isPhoneValid(value){
    const regex = /^\d{10,13}$/
    return regex.test(value.trim())
}

export function isAgeValid(value){
    const regex = /^(?:[1-9][0-9]?|1[0-9]{2}|200)$/
    return regex.test(value.trim())
}

export function isPasswordValid(value){
    const regex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{8,}$/
    return regex.test(value.trim())
}

export function isRepasswordValid(password, repassword){
 return password === repassword
}

export function setupValidation(inputId, alertId, validateFn){

    const input = document.getElementById(inputId)
    const alert = document.getElementById(alertId)

    input.addEventListener('input', ()=>{
        if(validateFn(input.value)){
            alert.classList.add('d-none')
        }
        else{
            alert.classList.remove('d-none')
        }
        enableSubmit()
    })

}
export function enableSubmit(){
   const inputs = {
    name: document.getElementById('nameInput').value,
    email: document.getElementById('emailInput').value,
    phone: document.getElementById('phoneInput').value,
    age: document.getElementById('ageInput').value,
    password: document.getElementById('passwordInput').value,
    repassword: document.getElementById('repasswordInput').value
   }
   const submitBtn = document.getElementById('submitBtn')

   const isValid = 
    isNameValid(inputs.name) && 
    isEmailValid(inputs.email) &&
    isPhoneValid(inputs.phone) &&
    isAgeValid(inputs.age) &&
    isPasswordValid(inputs.password) &&
    isRepasswordValid(inputs.password, inputs.repassword)

    if(isValid){
        submitBtn.classList.remove('disabled')
        submitBtn.classList.add('enabled')
    }
    else{
       submitBtn.classList.remove('enabled')
       submitBtn.classList.add('disabled')
    }
}

