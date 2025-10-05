var logInEmail = document.querySelector("#logInEMail")
var logInPassword = document.querySelector("#passwordEmailLogIN")
var btnLogIn = document.querySelector("#loginBtn")
var cheack = document.querySelector("#false")
var welcomeSection = document.querySelector("#welcomeSection")
var firstSection = document.querySelector("#firstSection")
var logout = document.querySelector("#logout")
var text = document.querySelector("#text")




var validEmail;

var emailRegex;


var validPassword;

var passRegex;


if(localStorage.getItem("list")== null){
    var list = []
}else{
    var list = JSON.parse(localStorage.getItem("list"))
}



btnLogIn.addEventListener("click",function(){
    if(emailRegex.test(validEmail) && (passRegex.test(validPassword))){

        logINObject = {
            Email: logInEmail.value,
            password: logInPassword.value,
        }
        list.push(logINObject)
        localStorage.setItem("list", JSON.stringify(list))
        clearLogIn()
        cheack.classList.replace("d-block" , "d-none")
        welcomeSection.classList.replace("d-none","d-block")
        firstSection.classList.replace("d-flex","d-none")

        text.innerHTML+= "welcome "+logINObject.Email

    }else{
        cheack.classList.replace("d-none" , "d-block")
    }
})




function clearLogIn(){
    logInEmail.value = ''
    logInPassword.value = ''

    logInEmail.classList.remove("is-valid")
    logInPassword.classList.remove("is-valid")
}

function valid(){
     validEmail = logInEmail.value
     emailRegex =/^[^\s@]+@gmail\.com$/
    if(emailRegex.test(validEmail)){
        logInEmail.classList.add("is-valid")
        logInEmail.classList.remove("is-invalid");
    }else{
        logInEmail.classList.add("is-invalid")
        logInEmail.classList.remove("is-valid");
    }


}

function validPass(){
     validPassword = logInPassword.value
     passRegex = /^[^\s]{4,8}$/
    if(passRegex.test(validPassword)){
        logInPassword.classList.add("is-valid")
        logInPassword.classList.remove("is-invalid");
    }else{
        logInPassword.classList.add("is-invalid")
        logInPassword.classList.remove("is-valid");
    }
    
}


logInEmail.addEventListener("keyup",function(){
    valid()
   
})
logInPassword.addEventListener("keyup",function(){
    validPass()
})

logout.addEventListener("click",function(){
    welcomeSection.classList.replace("d-block","d-none")
    firstSection.classList.replace("d-none","d-flex")
})



