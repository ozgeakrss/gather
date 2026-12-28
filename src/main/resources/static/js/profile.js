const profileMessage=document.getElementById("profile-message");
const userDetail=document.getElementById("user-detail");
const userForm=document.getElementById("user-form");
const editProfileButton=document.getElementById("edit-profile-btn");
const saveProfileButton=document.getElementById("save-user-btn");
const cancelProfileButton=document.getElementById("cancel-profile-btn");
let currentProfile;

function renderProfile(profile){
    currentProfile=profile;
    document.getElementById("profile-name").textContent=profile.name;
    document.getElementById("profile-username").textContent=profile.username;
    document.getElementById("profile-email").textContent=profile.email;
    userDetail.hidden=false;
}

function profileError(error,message){
    if(error.status===401){
        window.location.replace("index.html");
        return;
    }
    showMessage(profileMessage,message+" "+error.message,true);
}

async function loadProfile(){
    try{
        renderProfile(await sessionUserRequest);
        showMessage(profileMessage,"");
    }
    catch(error){
        profileError(error,"Profil yüklenemedi.");
    }
}

function closeProfileForm(){
    userForm.hidden=true;
    editProfileButton.hidden=false;
    editProfileButton.focus();
}

editProfileButton.addEventListener("click",function (){
    userForm.elements.name.value=currentProfile.name;
    userForm.elements.username.value=currentProfile.username;
    userForm.elements.email.value=currentProfile.email;
    showMessage(profileMessage,"");
    editProfileButton.hidden=true;
    userForm.hidden=false;
    userForm.elements.name.focus();
});

cancelProfileButton.addEventListener("click",function (){
    closeProfileForm();
    showMessage(profileMessage,"");
});

userForm.addEventListener("submit",async function (event){
    event.preventDefault();
    const changes=Object.fromEntries(new FormData(userForm));
    saveProfileButton.disabled=true;
    cancelProfileButton.disabled=true;
    showMessage(profileMessage,"Profil kaydediliyor...");
    try{
        renderProfile(await apiRequest("/api/users/me",{
            method:"PUT",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(changes)
        }));
        closeProfileForm();
        showMessage(profileMessage,"Profilin güncellendi.");
    }
    catch(error){
        profileError(error,"Profil kaydedilemedi.");
    }
    finally{
        saveProfileButton.disabled=false;
        cancelProfileButton.disabled=false;
    }
});

loadProfile();
