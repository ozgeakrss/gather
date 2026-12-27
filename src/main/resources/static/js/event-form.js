const createEventForm=document.getElementById("createEventForm");
if(createEventForm){
    createEventForm.addEventListener("submit", async function (event){
        event.preventDefault();
        const eventName=document.getElementById("eventName").value.trim();
        const eventDescription=document.getElementById("eventDescription").value.trim();
        const eventCategory = document.getElementById("eventCategory").value;
        const eventTime = document.getElementById("eventTime").value;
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
                const newEvent = {
                    title: eventName,
                    description: eventDescription,
                    category: eventCategory,
                    date: eventDate,
                    time: eventTime,
                    location: eventLocation,
                    capacity: participantLimit
                };

                try {
                    const response = await fetch("/api/events", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(newEvent)
                    });

                    if (response.ok) {
                        alert("Etkinlik başarıyla oluşturuldu!");
                        createEventForm.reset();
                    } else {
                        alert("Etkinlik oluşturulamadı. Hata kodu: " + response.status);
                    }
                } catch (error) {
                    console.error("Etkinlik oluşturma hatası:", error);
                    alert("Sunucuya bağlanılamadı!");
                }
            }

        }

    });
}