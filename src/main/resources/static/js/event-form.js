const createEventForm=document.getElementById("createEventForm");
const eventId=new URLSearchParams(window.location.search).get("id");
const eventFormMessage=document.getElementById("event-form-message");
const createEventButton=document.getElementById("createEventButton");
const cancelEventLink=document.getElementById("cancel-event-link");
const createEventLogin="index.html?continue=create-event";

async function openCreateForm(){
    try{
        await sessionUserRequest;
        createEventForm.hidden=false;
        showMessage(eventFormMessage,"");
    }
    catch(error){
        if(error.status===401){
            window.location.replace(createEventLogin);
            return;
        }
        showMessage(eventFormMessage,"Etkinlik formu açılamadı. "+error.message,true);
    }
}

async function loadEventForm(){
    if(!isValidId(eventId)){
        createEventForm.hidden=true;
        showMessage(eventFormMessage,"Geçerli bir etkinlik seçilmedi.",true);
        return;
    }
    document.title="Etkinlik Düzenle | Gather";
    document.getElementById("event-form-title").textContent="Etkinliği Düzenle";
    document.getElementById("event-form-description").textContent="Etkinlik bilgilerini güncelle.";
    createEventButton.textContent="Değişiklikleri Kaydet";
    cancelEventLink.href="event-detail.html?id="+eventId;
    createEventForm.hidden=true;
    showMessage(eventFormMessage,"Etkinlik yükleniyor...");
    try{
        const event=await apiRequest("/api/events/"+eventId);
        document.getElementById("eventName").value=event.title||"";
        document.getElementById("eventDescription").value=event.description||"";
        const categorySelect=document.getElementById("eventCategory");
        if(event.category&&!Array.from(categorySelect.options).some(function (option){return option.value===event.category;})){
            const option=document.createElement("option");
            option.value=event.category;
            option.textContent=event.category;
            categorySelect.appendChild(option);
        }
        categorySelect.value=event.category||"";
        document.getElementById("eventDate").value=normalizeEventDate(event.date);
        document.getElementById("eventTime").value=normalizeEventTime(event.time);
        document.getElementById("eventLocation").value=event.location||"";
        document.getElementById("participantLimit").value=event.capacity??"";
        createEventForm.hidden=false;
        showMessage(eventFormMessage,"");
    }
    catch(error){
        showMessage(eventFormMessage,"Etkinlik yüklenemedi. Kayıt silinmiş olabilir. "+error.message,true);
    }
}

createEventForm.addEventListener("submit",async function (event){
    event.preventDefault();
    const eventName=document.getElementById("eventName").value.trim();
    const eventDescription=document.getElementById("eventDescription").value.trim();
    const eventCategory=document.getElementById("eventCategory").value;
    const eventTime=document.getElementById("eventTime").value;
    const eventDate=document.getElementById("eventDate").value;
    const eventLocation=document.getElementById("eventLocation").value.trim();
    const participantLimit=Number(document.getElementById("participantLimit").value);
    const today=new Date();
    const todayDate=today.getFullYear()+"-"+String(today.getMonth()+1).padStart(2,"0")+"-"+String(today.getDate()).padStart(2,"0");

    if(eventName.length<3){
        showMessage(eventFormMessage,"Etkinlik adı en az 3 karakter olmalıdır.",true);
        return;
    }
    if(eventDescription.length<10){
        showMessage(eventFormMessage,"Etkinlik açıklaması en az 10 karakter olmalıdır.",true);
        return;
    }
    if(!eventCategory||!eventTime||!eventDate||!eventLocation){
        showMessage(eventFormMessage,"Lütfen tüm alanları doldurun.",true);
        return;
    }
    if(eventId===null&&eventDate<todayDate){
        showMessage(eventFormMessage,"Etkinlik tarihi geçmiş bir tarih olamaz.",true);
        return;
    }
    if(!Number.isInteger(participantLimit)||participantLimit<1||participantLimit>2147483647){
        showMessage(eventFormMessage,"Katılımcı limiti 1 ile 2147483647 arasında bir tam sayı olmalıdır.",true);
        return;
    }

    const eventData={
        title:eventName,
        description:eventDescription,
        category:eventCategory,
        date:eventDate,
        time:eventTime,
        location:eventLocation,
        capacity:participantLimit
    };
    createEventButton.disabled=true;
    showMessage(eventFormMessage,"Etkinlik kaydediliyor...");
    try{
        const savedEvent=await apiRequest(eventId===null ? "/api/events" : "/api/events/"+eventId,{
            method:eventId===null ? "POST" : "PUT",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(eventData)
        });
        window.location.href="event-detail.html?id="+savedEvent.id;
    }
    catch(error){
        if(eventId===null&&error.status===401){
            window.location.replace(createEventLogin);
            return;
        }
        showMessage(eventFormMessage,"Etkinlik kaydedilemedi. "+error.message,true);
    }
    finally{
        createEventButton.disabled=false;
    }
});
if(eventId===null){
    openCreateForm();
}
else{
    loadEventForm();
}
