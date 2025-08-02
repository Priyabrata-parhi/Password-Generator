let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let passBox = document.getElementById("passBox");
let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");
let genBtn = document.getElementById("genBtn");
let copyIcon = document.getElementById("copyIcon");

// showing input slider value
sliderValue.textContent = inputSlider.value;
inputSlider.addEventListener('input',()=>{
    sliderValue.textContent = inputSlider.value;
})

genBtn.addEventListener('click',()=>{
    passBox.value = generatePassword();
}) 

let lowerchars = "abcdefghijklmnopqrstuvwxyz";
let upperchars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let allnumbers  = "0123456789";
let allsymbols = "!@#$%^&*+"

// function to generate Password
function generatePassword(){
    let genpassword = "";
    let allchars =  "";

    allchars += lowercase.checked ? lowerchars : "";
    allchars += uppercase.checked ? upperchars : "";
    allchars += numbers.checked ? allnumbers : "";
    allchars += symbols.checked ? allsymbols : "";

   if(allchars == "" || allchars.length == 0){
      return genpassword;
   }
   
   let i=1;
   while(i<=inputSlider.value){
       genpassword += allchars.charAt(Math.floor(Math.random() * allchars.length));
       i++;
   }
   return genpassword;
}

copyIcon.addEventListener('click', () =>{
    if(passBox.value != "" || passBox.value.length >= 1){
        navigator.clipboard.writeText(passBox.value);
        copyIcon.innerText = "check"
        copyIcon.title = "password copied";

        setTimeout(()=>{
             copyIcon.innerHTML = "content_copy";
             copyIcon.title = "";

        },2000)
    }
})