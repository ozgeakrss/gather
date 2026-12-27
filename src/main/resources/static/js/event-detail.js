const eventId=new URLSearchParams(window.location.search).get("id");
const eventDetail=document.getElementById("event-detail");
const detailMessage=document.getElementById("detail-message");
const deleteEventButton=document.getElementById("delete-event-btn");
const editEventLink=document.getElementById("edit-event-link");
let currentEvent=null;

async function loadEventDetail(){
    if(!isValidId(eventId)){
        showMessage(detailMessage,"Görüntülemek için ana sayfadan bir etkinlik seç.",true);
        return;
    }
    try{
        currentEvent=await apiRequest("/api/events/"+eventId);
        document.title=(currentEvent.title||"Etkinlik Detayı")+" | Gather";
        document.getElementById("event-title").textContent=currentEvent.title||"İsimsiz etkinlik";
        document.getElementById("event-description").textContent=currentEvent.description||"Açıklama eklenmemiş.";
        document.getElementById("event-date").textContent=formatEventDate(currentEvent.date);
        document.getElementById("event-time").textContent=normalizeEventTime(currentEvent.time)||currentEvent.time||"Saat belirtilmedi";
        document.getElementById("event-location").textContent=currentEvent.location||"Konum belirtilmedi";
        document.getElementById("event-category").textContent=getCategoryName(currentEvent.category);
        document.getElementById("event-capacity").textContent=currentEvent.capacity??"Belirtilmedi";
        document.getElementById("event-image").src=getEventImage(currentEvent.category);
        editEventLink.href="create-event.html?id="+eventId;
        eventDetail.hidden=false;
        showMessage(detailMessage,"");
    }
    catch(error){
        showMessage(detailMessage,"Etkinlik yüklenemedi. Kayıt silinmiş olabilir. "+error.message,true);
    }
}

deleteEventButton.addEventListener("click",async function (){
    if(!currentEvent||!confirm('"'+(currentEvent.title||"İsimsiz etkinlik")+'" etkinliğini silmek istiyor musun?')){
        return;
    }
    deleteEventButton.disabled=true;
    try{
        await apiRequest("/api/events/"+eventId,{method:"DELETE"});
        window.location.href="home.html";
    }
    catch(error){
        showMessage(detailMessage,"Etkinlik silinemedi. "+error.message,true);
    }
    finally{
        deleteEventButton.disabled=false;
    }
});

loadEventDetail();
