const loginTab=document.getElementById("login-tab");
const registerTab=document.getElementById("register-tab");
const loginForm=document.getElementById("login-form");
const registerForm=document.getElementById("register-form");

loginTab.addEventListener("click",function (){
    loginForm.hidden=false;
    registerForm.hidden=true;
    loginTab.classList.add("active");
    registerTab.classList.remove("active");
});

registerTab.addEventListener("click",function (){
    loginForm.hidden=true;
    registerForm.hidden=false;
    registerTab.classList.add("active");
    loginTab.classList.remove("active");
});

registerForm.addEventListener("submit",function (event){
    event.preventDefault();
    const name=document.getElementById("register-name").value.trim();
    const username=document.getElementById("register-username").value.trim();
    const email=document.getElementById("register-email").value.trim();
    const password=document.getElementById("register-password").value;
    const passwordRepeat=document.getElementById("register-password-repeat").value;

    if(name===""||username===""||email===""||password.trim()===""||passwordRepeat.trim()===""){
        alert("Lütfen tüm alanları doldurun.");
    }
    else if(password!==passwordRepeat){
        alert("Girdiğiniz şifreler eşleşmiyor.");
    }
    else{
        alert("Kayıt formu doğrulandı!");
    }
});

loginForm.addEventListener("submit",function (event) {
    event.preventDefault();

    const email=document.getElementById("login-email").value.trim();
    const password=document.getElementById("login-password").value;

    if(password.trim()===""||email===""){
        alert("Lütfen e-posta ve şifre alanlarını doldurun.");
    }
    else{
        alert("Giriş formu doğrulandı!");
    }
});