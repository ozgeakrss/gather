const categoryNames={
    technology:"Teknoloji",
    education:"Eğitim",
    sports:"Spor",
    art:"Sanat",
    social:"Sosyal"
};

async function apiRequest(url, options={}){
    const response=await fetch(url,options);
    if(!response.ok){
        throw new Error("Hata kodu: "+response.status);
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
