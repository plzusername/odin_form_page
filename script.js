function convertToArray(nodeList){
    return Array.from(nodeList)
}

const sign_up_button = document.querySelector('button')
const input_fields = convertToArray(document.querySelectorAll('.form-control-section > *'))
const password_inputs = convertToArray(document.querySelectorAll(`input[type='password']`))
const form = document.querySelector('form')

function checkPasswordValidity(input_field){
    const password_length = input_field.value.length >=8 && input_field.value.length <=32
    const passwords_matching = password_inputs[0].value == password_inputs[1].value

    return {password_length, passwords_matching}
}

const getInputType = input_field => input_field.type 

function conditionsOfInput(input_field){
    const input_type = getInputType(input_field)
    const passwordValidity = checkPasswordValidity(input_field).password_length
     && checkPasswordValidity(input_field).passwords_matching

    const inputConditions = {
        'text': input_field.value.length > 3,
        'email': input_field.checkValidity(),
        'tel': input_field.checkValidity(),
        'password': passwordValidity,
    }

    return inputConditions[input_type]
    
}

function addErrorMessage(input_field, message){
    const error_element = input_field.querySelector('span')
    error_element.textContent = message
}

function inputIsValid(input_field){
    return conditionsOfInput(input_field)
}

function getErrorMessage(input_field){
    const input_type = getInputType(input_field)
    let passwordMessage;

    if(!checkPasswordValidity(input_field).password_length){
        passwordMessage = 'Password must be between 8 - 32 characters'
    }
    if(!checkPasswordValidity(input_field).passwords_matching && passwordMessage === undefined){
        passwordMessage = 'Passwords must match'
    }


    const errorMessages = {
        'text': 'Name must be 3 characters or more',
        'email': 'Enter valid email',
        'tel': 'Enter valid phone number',
        'password': passwordMessage,
    }

    return errorMessages[input_type]
}

function validateInput(input_field){
    const input = input_field.querySelector('input')
    addErrorMessage(input_field, '')

    if(!inputIsValid(input)){
        const errorMessage = getErrorMessage(input)
        addErrorMessage(input_field, errorMessage)

    }
}

form.addEventListener('submit', event=>{
    event.preventDefault()
})

form.addEventListener("invalid",  (event) =>{
    event.preventDefault();
}, true);

sign_up_button.addEventListener('click', ()=>{
    input_fields.forEach(input_field => {
        validateInput(input_field)
        input_field
    })
})