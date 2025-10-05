
var nameWelcome = document.querySelector("#nameWelcome")
var signUPEMail = document.querySelector("#signUPEMail")
var passwordEmailSignUP = document.querySelector("#passwordEmailSignUP")
var signUpBtn = document.querySelector("#signUp")

var success = document.querySelector("#success")
var notSuccess = document.querySelector("#notSuccess")
var EmailSignUPp;
var passSignUP;

if(localStorage.getItem("listUp")== null){
    var listUp = []
}else{
    var listUp = JSON.parse(localStorage.getItem("listUp"))
}

signUpBtn.addEventListener("click", function () {
    EmailSignUPp = signUPEMail.value;
    passSignUP = passwordEmailSignUP.value;

    
    if (emailRegex.test(EmailSignUPp) && passRegex.test(passSignUP)) {

        
        var isExist = listUp.some(function (user) {
            return user.EmailSignUP === EmailSignUPp;
        });

        if (isExist) {
            notSuccess.innerText = "This email already exists!";
            notSuccess.classList.replace("d-none", "d-block");
            success.classList.replace("d-block", "d-none");
        } else {
            
            var SignUpOpject = {
                NameSignUp: nameWelcome.value,
                EmailSignUP: signUPEMail.value,
                passSignUp: passwordEmailSignUP.value,
            };

            listUp.push(SignUpOpject);
            localStorage.setItem("listUp", JSON.stringify(listUp));
            clearSignUp();

            success.classList.replace("d-none", "d-block");
            notSuccess.classList.replace("d-block", "d-none");
        }

    } else {
        success.classList.replace("d-block", "d-none");
        notSuccess.innerText = "Please enter valid data!";
        notSuccess.classList.replace("d-none", "d-block");
    }
});


function clearSignUp(){
    nameWelcome.value = ''
    signUPEMail.value = ''
    passwordEmailSignUP.value = ''

    passwordEmailSignUP.classList.remove("is-valid");
    signUPEMail.classList.remove("is-valid");
}



function validEmailSignUP(){
    EmailSignUPp = signUPEMail.value
    emailRegex =/^[^\s@]+@gmail\.com$/
   if(emailRegex.test(EmailSignUPp)){
       signUPEMail.classList.add("is-valid")
       signUPEMail.classList.remove("is-invalid");
   }else{
       signUPEMail.classList.add("is-invalid")
       signUPEMail.classList.remove("is-valid");
   }


}

function validPassSignUp(){
    passSignUP = passwordEmailSignUP.value
    passRegex = /^[^\s]{4,8}$/
   if(passRegex.test(passSignUP)){
       passwordEmailSignUP.classList.add("is-valid")
       passwordEmailSignUP.classList.remove("is-invalid");
   }else{
       passwordEmailSignUP.classList.add("is-invalid")
       passwordEmailSignUP.classList.remove("is-valid");
   }
   
}
passwordEmailSignUP.addEventListener("keyup",function(){
validPassSignUp()
})

signUPEMail.addEventListener("keyup",function(){
    validEmailSignUP()
})

