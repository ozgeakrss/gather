const searchInput=document.getElementById("event-search");
const searchButton=document.getElementById("search-btn");
const categoryButtons=document.querySelectorAll(".category-btn");
const eventsContainer=document.getElementById("events-container");
const eventTemplate=document.getElementById("event-card-template");
const eventsMessage=document.getElementById("events-message");
const retryButton=document.getElementById("retry-events-btn");

let selectedCategory="all";
let events=[];

function applyFilters(){
    const searchText=searchInput.value.trim().toLocaleLowerCase("tr-TR");
    const filteredEvents=events.filter(function (event){
        const title=String(event.title||"").toLocaleLowerCase("tr-TR");
        const location=String(event.location||"").toLocaleLowerCase("tr-TR");
        const matchesSearch=title.includes(searchText)||location.includes(searchText);
        const matchesCategory=selectedCategory==="all"||event.category===selectedCategory;
        return matchesSearch&&matchesCategory;
    });

    eventsContainer.replaceChildren();
    filteredEvents.forEach(function (event){
        const card=eventTemplate.content.cloneNode(true);
        card.querySelector(".event-card").dataset.id=event.id;
        card.querySelector(".event-card-image").src=getEventImage(event.category);
        card.querySelector(".event-category").textContent=getCategoryName(event.category);
        card.querySelector(".event-title").textContent=event.title||"İsimsiz etkinlik";
        card.querySelector(".event-short-description").textContent=event.description||"Açıklama eklenmemiş.";
        card.querySelector(".event-location").textContent=event.location||"Konum belirtilmedi";
        card.querySelector(".event-date").textContent=formatEventDate(event.date);
        card.querySelector(".event-btn").href="event-detail.html?id="+event.id;
        eventsContainer.appendChild(card);
    });

    if(events.length===0){
        showMessage(eventsMessage,"Henüz etkinlik yok. İlk etkinliği sen oluşturabilirsin.");
    }
    else if(filteredEvents.length===0){
        showMessage(eventsMessage,"Aramana uygun etkinlik bulunamadı.");
    }
    else{
        showMessage(eventsMessage,filteredEvents.length+" etkinlik gösteriliyor.");
    }
}

async function loadEvents(){
    retryButton.hidden=true;
    eventsContainer.replaceChildren();
    searchInput.disabled=true;
    searchButton.disabled=true;
    categoryButtons.forEach(function (button){button.disabled=true;});
    showMessage(eventsMessage,"Etkinlikler yükleniyor...");
    try{
        events=await apiRequest("/api/events");
        applyFilters();
        searchInput.disabled=false;
        searchButton.disabled=false;
        categoryButtons.forEach(function (button){button.disabled=false;});
    }
    catch(error){
        showMessage(eventsMessage,"Etkinlikler yüklenemedi. "+error.message,true);
        retryButton.hidden=false;
    }
}

searchButton.addEventListener("click",applyFilters);
searchInput.addEventListener("input",applyFilters);
retryButton.addEventListener("click",loadEvents);
categoryButtons.forEach(function (button){
    button.addEventListener("click",function(){
        selectedCategory=button.dataset.category;
        categoryButtons.forEach(function (item){item.classList.remove("active");});
        button.classList.add("active");
        applyFilters();
    });
});
window.addEventListener("pageshow",function (event){
    if(event.persisted){loadEvents();}
});
loadEvents();
