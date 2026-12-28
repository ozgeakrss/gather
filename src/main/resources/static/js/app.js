const categoryNames={
    technology:"Teknoloji",
    education:"Eğitim",
    sports:"Spor",
    art:"Sanat",
    social:"Sosyal"
};

async function apiRequest(url, options={}){
    const method=(options.method||"GET").toUpperCase();
    if(!["GET","HEAD","OPTIONS"].includes(method)){
        const csrf=await apiRequest("/api/auth/csrf");
        const headers=new Headers(options.headers);
        headers.set(csrf.headerName,csrf.token);
        options={...options,headers};
    }
    const response=await fetch(url,options);
    if(!response.ok){
        const contentType=response.headers.get("content-type")||"";
        const problem=contentType.includes("json") ? await response.json() : null;
        const error=new Error(problem?.detail||"Hata kodu: "+response.status);
        error.status=response.status;
        throw error;
    }
    const body=await response.text();
    return body ? JSON.parse(body) : null;
}

function showMessage(element, text, isError=false){
    element.textContent=text;
    element.classList.toggle("error-message",isError);
}

function getCategoryName(category){
    return categoryNames[category]||category||"Kategori belirtilmedi";
}

function getEventImage(category){
    if(category==="art"){
        return "images/konser.png";
    }
    if(category==="sports"){
        return "images/yuruyus.png";
    }
    return "images/bulusma.png";
}

function normalizeEventDate(value){
    const date=String(value||"");
    const parts=date.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if(parts){
        return parts[3]+"-"+parts[2].padStart(2,"0")+"-"+parts[1].padStart(2,"0");
    }
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "";
}

function formatEventDate(value){
    const normalized=normalizeEventDate(value);
    const date=new Date(normalized+"T00:00:00");
    return Number.isNaN(date.getTime()) ? value||"Tarih belirtilmedi" : date.toLocaleDateString("tr-TR");
}

function normalizeEventTime(value){
    const time=String(value||"").replace(".",":");
    return /^\d{2}:\d{2}(:\d{2})?$/.test(time) ? time.slice(0,5) : "";
}

function isValidId(value){
    return /^[1-9]\d*$/.test(value||"");
}

const authNavigation=document.querySelector(".auth-buttons");
const sessionUserRequest=authNavigation ? apiRequest("/api/users/me") : null;

async function updateAuthNavigation(){
    try{
        await sessionUserRequest;
    }
    catch{
        return;
    }

    authNavigation.querySelector("[data-login]").hidden=true;
    authNavigation.querySelector("[data-profile]").hidden=false;
    document.querySelectorAll("[data-create-event]").forEach(function (element){
        element.hidden=false;
    });
    const logoutButton=authNavigation.querySelector("[data-logout]");
    logoutButton.hidden=false;
    const message=document.createElement("p");
    message.className="status-message";
    message.setAttribute("role","alert");
    authNavigation.closest("nav").after(message);

    logoutButton.addEventListener("click",async function (){
        logoutButton.disabled=true;
        showMessage(message,"");
        try{
            await apiRequest("/api/auth/logout",{method:"POST"});
            window.location.replace("index.html");
        }
        catch(error){
            showMessage(message,"Çıkış yapılamadı. "+error.message,true);
            logoutButton.disabled=false;
        }
    });
}

if(sessionUserRequest){
    updateAuthNavigation();
    window.addEventListener("pageshow",function (event){
        if(event.persisted){
            window.location.reload();
        }
    });
}
