const API_KEY = "630af9135387a7eeccbe5f3bcb49807a";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const dayName = document.getElementById("dayName");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const weatherCondition = document.getElementById("weatherCondition");
const cityName = document.getElementById("cityName");

const quote = document.getElementById("quote");

const dayButtons = document.querySelectorAll(".day-btn");

const quotes = [

    "Every sunrise brings a new opportunity.",

    "Storms never last forever.",

    "Small steps every day lead to big success.",

    "The sky changes, and so can your day.",

    "Keep moving forward no matter the weather."

];


const iconMap = {

    Clear: "assets/sun.png",

    Clouds: "assets/sunny.webp",

    Rain: "assets/rain.png",

    Drizzle: "assets/rain.png",

    Thunderstorm: "assets/thunderstorm.png",

    Snow: "assets/snow.webp",

    Mist: "assets/mist.png",

    Fog: "assets/mist.png",

    Haze: "assets/mist.png"

};

searchBtn.addEventListener("click", searchWeather);

cityInput.addEventListener("keydown", function(e){

    if(e.key === "Enter"){

        searchWeather();

    }

});

function searchWeather(){

    const city = cityInput.value.trim();

    if(city === "") return;

    getForecast(city);

}

async function getForecast(city){

    try{

        const response = await fetch(

            `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`

        );

        const data = await response.json();

        if(data.cod !== "200"){

            alert("City not found.");

            return;

        }

        cityName.textContent = `${data.city.name}, ${data.city.country}`;

        showRandomQuote();

        const dailyForecast = [];

        const usedDates = [];

        data.list.forEach(item=>{

            const date = item.dt_txt.split(" ")[0];

            if(!usedDates.includes(date) && dailyForecast.length < 5){

                usedDates.push(date);

                dailyForecast.push(item);

            }

        });

        updateMainWeather(dailyForecast[0]);

        updateForecastButtons(dailyForecast);

    }

    catch(error){

        console.log(error);

        alert("Unable to fetch weather.");

    }

}

function updateMainWeather(weather){

    const date = new Date(weather.dt_txt);

    dayName.textContent = date.toLocaleDateString("en-US",{

        weekday:"long"

    });

    temperature.textContent = `${Math.round(weather.main.temp)}°C`;

    weatherCondition.textContent = weather.weather[0].main;

    weatherIcon.src = iconMap[weather.weather[0].main] || "assets/weather/cloudy.svg";

}

function updateForecastButtons(days){

    dayButtons.forEach((button,index)=>{

        if(!days[index]) return;

        const weather = days[index];

        const date = new Date(weather.dt_txt);

        button.querySelector("span").textContent =
        date.toLocaleDateString("en-US",{

            weekday:"short"

        });

        button.querySelector("img").src =
        iconMap[weather.weather[0].main] || "assets/weather/cloudy.svg";

        button.querySelector("small").textContent =
        `${Math.round(weather.main.temp)}°C`;

        button.onclick = function(){

            document.querySelector(".active")?.classList.remove("active");

            button.classList.add("active");

            updateMainWeather(weather);

        };

    });

}

function showRandomQuote(){

    quote.textContent =

    `"${quotes[Math.floor(Math.random()*quotes.length)]}"`;

}

getForecast("Lagos");

const themeSwitch = document.getElementById("themeSwitch");

themeSwitch.addEventListener("change", () => {

    if (themeSwitch.checked) {

        document.body.style.backgroundImage =
            "url('backgrounds/Background day.jpg')";

    } else {

        document.body.style.backgroundImage =
            "url('backgrounds/Background_night.jpg')";

    }

});