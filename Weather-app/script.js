const inputElem = document.querySelector("#city-input");
const buttonElem = document.querySelector("#search");

// UI Elements
const tempUI = document.querySelector("#temp");
const cityUI = document.querySelector("#city-name");
const conditionUI = document.querySelector("#condition-text");
const iconUI = document.querySelector("#weather-icon");
const timeUI = document.querySelector("#local-time");
const dateUI = document.querySelector("#local-date");

buttonElem.addEventListener("click", async () => {
    const location = inputElem.value.trim();
    if (!location) return;

    try {
     
        const API_KEY = "6ffc6c6c42f1468ea6f62540262901"; 
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${location}`);
        
        if (!response.ok) throw new Error("Location not found");
   
        const data = await response.json();
        updateDOM(data);

    } catch (error) {
        alert(error.message);
    }
    
    inputElem.value = "";
});

function updateDOM(data) {
    const { temp_c, condition } = data.current;
    const { name, localtime } = data.location;

    const [date, time] = localtime.split(" ");

    tempUI.innerText = `${temp_c} °C`;
    cityUI.innerText = name;
    conditionUI.innerText = condition.text;
    iconUI.src = condition.icon;
    timeUI.innerText = time;
    dateUI.innerText = date;
}