const userId=new URLSearchParams(window.location.search).get("id");
const userList=document.getElementById("user-list");
const userTemplate=document.getElementById("user-card-template");
const usersMessage=document.getElementById("users-message");
const retryUsersButton=document.getElementById("retry-users-btn");
const userDetail=document.getElementById("user-detail");
const userForm=document.getElementById("user-form");
const userFormMessage=document.getElementById("user-form-message");
const saveUserButton=document.getElementById("save-user-btn");
const deleteUserButton=document.getElementById("delete-user-btn");
let currentUser=null;

async function loadUsers(){
    retryUsersButton.hidden=true;
    showMessage(usersMessage,"Kullanıcılar yükleniyor...");
    userList.replaceChildren();
    try{
        const users=await apiRequest("/api/users");
        users.forEach(function (user){
            const card=userTemplate.content.cloneNode(true);
            card.querySelector(".user-card").dataset.id=user.id;
            card.querySelector(".user-name").textContent=user.name||"İsimsiz kullanıcı";
            card.querySelector(".user-username").textContent=user.username||"Kullanıcı adı belirtilmedi";
            card.querySelector(".user-email").textContent=user.email||"E-posta belirtilmedi";
            card.querySelector(".user-link").href="profile.html?id="+user.id;
            userList.appendChild(card);
        });
        showMessage(usersMessage,users.length ? users.length+" kullanıcı listeleniyor." : "Henüz kullanıcı yok. İlk kullanıcı kaydını oluşturabilirsin.");
    }
    catch(error){
        showMessage(usersMessage,"Kullanıcılar yüklenemedi. "+error.message,true);
        retryUsersButton.hidden=false;
    }
}

async function loadUser(){
    userForm.hidden=true;
    if(!isValidId(userId)){
        showMessage(userFormMessage,"Geçerli bir kullanıcı seçilmedi.",true);
        return;
    }
    showMessage(userFormMessage,"Kullanıcı yükleniyor...");
    try{
        currentUser=await apiRequest("/api/users/"+userId);
        document.getElementById("profile-name").textContent=currentUser.name||"İsimsiz kullanıcı";
        document.getElementById("profile-username").textContent=currentUser.username||"Belirtilmedi";
        document.getElementById("profile-email").textContent=currentUser.email||"Belirtilmedi";
        document.getElementById("profile-id").textContent=currentUser.id;
        document.getElementById("user-name").value=currentUser.name||"";
        document.getElementById("user-username").value=currentUser.username||"";
        document.getElementById("user-email").value=currentUser.email||"";
        document.getElementById("user-form-title").textContent="Kullanıcıyı Düzenle";
        saveUserButton.textContent="Değişiklikleri Kaydet";
        document.getElementById("cancel-user-link").href="profile.html?id="+userId;
        userDetail.hidden=false;
        showMessage(userFormMessage,"");
    }
    catch(error){
        showMessage(userFormMessage,"Kullanıcı yüklenemedi. Kayıt silinmiş olabilir. "+error.message,true);
    }
}

document.getElementById("edit-profile-btn").addEventListener("click",function (){
    userForm.hidden=false;
    document.getElementById("user-name").focus();
});

userForm.addEventListener("submit",async function (event){
    event.preventDefault();
    const name=document.getElementById("user-name").value.trim();
    const username=document.getElementById("user-username").value.trim();
    const email=document.getElementById("user-email").value.trim();
    if(!name||!username||!email){
        showMessage(userFormMessage,"Lütfen tüm alanları doldurun.",true);
        return;
    }
    saveUserButton.disabled=true;
    showMessage(userFormMessage,"Kullanıcı kaydediliyor...");
    try{
        const savedUser=await apiRequest(userId===null ? "/api/users" : "/api/users/"+userId,{
            method:userId===null ? "POST" : "PUT",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({name:name,username:username,email:email})
        });
        window.location.href="profile.html?id="+savedUser.id;
    }
    catch(error){
        showMessage(userFormMessage,"Kullanıcı kaydedilemedi. "+error.message,true);
    }
    finally{
        saveUserButton.disabled=false;
    }
});

deleteUserButton.addEventListener("click",async function (){
    if(!currentUser||!confirm('"'+(currentUser.name||"İsimsiz kullanıcı")+'" kaydını silmek istiyor musun?')){
        return;
    }
    deleteUserButton.disabled=true;
    try{
        await apiRequest("/api/users/"+userId,{method:"DELETE"});
        window.location.href="profile.html";
    }
    catch(error){
        showMessage(userFormMessage,"Kullanıcı silinemedi. "+error.message,true);
    }
    finally{
        deleteUserButton.disabled=false;
    }
});

retryUsersButton.addEventListener("click",loadUsers);
loadUsers();
if(userId!==null){loadUser();}
