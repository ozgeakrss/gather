const createEventForm=document.getElementById("createEventForm");
if(createEventForm){
    createEventForm.addEventListener("submit",function (event){
        event.preventDefault();
        const eventName=document.getElementById("eventName").value.trim();
        const eventDescription=document.getElementById("eventDescription").value.trim();
        const eventDate=document.getElementById("eventDate").value;
        const eventLocation=document.getElementById("eventLocation").value.trim();
        const participantLimit=Number(document.getElementById("participantLimit").value);

        if(eventName.length<3){
            alert("Etkinlik adı en az 3 karakter olmalıdır.");
        }
        else if (eventDescription.length<10){
            alert("Ekinlik açıklaması en az 10 karakter olmalıdır.");
        }
        else{
            const today=new Date();
            const year=today.getFullYear();
            const month=String(today.getMonth()+1).padStart(2,"0");
            const day=String(today.getDate()).padStart(2,"0");
            const todayDate=`${year}-${month}-${day}`;

            if(eventDate<todayDate){
                alert("Etkinlik tarihi geçmiş bir tarih olamaz.");
            }
            else if(!Number.isInteger(participantLimit)||participantLimit<1){
                alert("Katılımcı limiti en az 1 olmalıdır.");
            }
            else{
                alert("Etkinlik bilgileri doğrulandı!");
            }

        }

    });
}