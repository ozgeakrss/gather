const loginTab=document.getElementById("login-tab");
const registerTab=document.getElementById("register-tab");
const loginForm=document.getElementById("login-form");
const registerForm=document.getElementById("register-form");
const authMessage=document.getElementById("auth-message");
const createEventAfterLogin=new URLSearchParams(window.location.search).get("continue")==="create-event";
const afterLogin=createEventAfterLogin ? "create-event.html" : "home.html";

function selectAuthForm(registering){
    loginForm.hidden=registering;
    registerForm.hidden=!registering;
    loginTab.classList.toggle("active",!registering);
    registerTab.classList.toggle("active",registering);
    loginTab.setAttribute("aria-pressed",String(!registering));
    registerTab.setAttribute("aria-pressed",String(registering));
    showMessage(authMessage,"");
}

loginTab.addEventListener("click",()=>selectAuthForm(false));
registerTab.addEventListener("click",()=>selectAuthForm(true));

if(createEventAfterLogin){
    showMessage(authMessage,"Etkinlik oluşturmak için giriş yap.");
}

async function submitAuthForm(form,url,options,onSuccess){
    const submitButton=form.querySelector("button[type=submit]");
    submitButton.disabled=true;
    loginTab.disabled=true;
    registerTab.disabled=true;
    showMessage(authMessage,"");
    try{
        await apiRequest(url,{method:"POST",...options});
        onSuccess();
    }
    catch(error){
        const message=error.status===401 ? "E-posta veya şifre hatalı." : error.message;
        showMessage(authMessage,message,true);
    }
    finally{
        submitButton.disabled=false;
        loginTab.disabled=false;
        registerTab.disabled=false;
    }
}

registerForm.addEventListener("submit",function (event){
    event.preventDefault();
    const {passwordRepeat,...registration}=Object.fromEntries(new FormData(registerForm));
    if(registration.password!==passwordRepeat){
        showMessage(authMessage,"Girdiğin şifreler eşleşmiyor.",true);
        return;
    }
    submitAuthForm(registerForm,"/api/auth/register",{
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(registration)
    },function (){
        registerForm.reset();
        selectAuthForm(false);
        document.getElementById("login-email").value=registration.email.trim();
        document.getElementById("login-password").focus();
        showMessage(authMessage,"Hesabın oluşturuldu. Şimdi giriş yapabilirsin.");
    });
});

loginForm.addEventListener("submit",function (event){
    event.preventDefault();
    const credentials=new URLSearchParams(new FormData(loginForm));
    submitAuthForm(loginForm,"/api/auth/login",{body:credentials},function (){
        window.location.replace(afterLogin);
    });
});

apiRequest("/api/users/me").then(function (){
    window.location.replace(afterLogin);
},function (){});
