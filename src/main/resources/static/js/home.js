const searchInput=document.getElementById("event-search");
const searchButton=document.getElementById("search-btn");
const categoryButtons=document.querySelectorAll(".category-btn");
const eventCards=document.querySelectorAll(".event-card");

let selectedCategory="all";
function applyFilters(){
    const searchText=searchInput.value.trim().toLowerCase();
    eventCards.forEach(function (card){
        const title=card.querySelector(".event-title").textContent.toLowerCase();
        const location=card.querySelector(".event-location").textContent.toLowerCase();
        const cardCategory=card.dataset.category;
        const matchesSearch=title.includes(searchText)|| location.includes(searchText);
        const matchesCategory=
            selectedCategory==="all"||cardCategory===selectedCategory;

        if(matchesSearch&&matchesCategory){
            card.style.display="";
        }
        else{
            card.style.display="none";
        }

    });
}
searchButton.addEventListener("click",applyFilters);
searchInput.addEventListener("input",applyFilters);

categoryButtons.forEach(function (button){
    button.addEventListener("click",function(){
        selectedCategory=button.dataset.category;
        categoryButtons.forEach(function (item){
            item.classList.remove("active");
        });
        button.classList.add("active");
        applyFilters();
    });
});