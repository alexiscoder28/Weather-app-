
const weatherForm = document.querySelector('.weatherForm');
const cityInput = document.querySelector('.cityInput');
const card = document.querySelector('.card');
const apikey = "1f58b19fc5ab78ca3ec5e7e0c53ad530"

weatherForm.addEventListener("submit",async event => {

    event.preventDefault();

    const city = cityInput.value;

    if(city){
        try{
            const weatherData = await getweatherData(city);
            displayweatherInfo(weatherData);

        }
        catch(error){
            console.error(error);
            displayError("City not found. Please try again.");
        }

    }

    else {
        displayError("Please enter a city name");
    }

});

async function getweatherData(city){
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;

    const response = await fetch(apiUrl);

    if(!response.ok){
        throw new Error("City not found");
    }
    const data = await response.json();
    console.log(data);

    return data;
    //

    console.log(response);
}

function displayweatherInfo(data){
  
    const {name: city, 
        main: {temp, humidity},
         weather: [{description, id}], 
         wind: {speed}} = data;
         card.textContent = '';
            card.style.display = "flex";

const cityDisplay = document.createElement('h2');
const tempDisplay = document.createElement('p');
const descriptionDisplay = document.createElement('p');
const humidityDisplay = document.createElement('p');
const windDisplay = document.createElement('p');
const weatherEmoji = document.createElement('p');

cityDisplay.textContent = city;
tempDisplay.textContent = `Temperature: ${(temp - 273.15).toFixed(2)} °C`;
descriptionDisplay.textContent = `Description: ${description}`;
humidityDisplay.textContent = `Humidity: ${humidity}%`;
windDisplay.textContent = `Wind Speed: ${speed} m/s`;
weatherEmoji.textContent = getweatherEmoji(id);

cityDisplay.classList.add('cityDisplay');
tempDisplay.classList.add('tempDisplay');
descriptionDisplay.classList.add('descriptionDisplay');
humidityDisplay.classList.add('humidityDisplay');
windDisplay.classList.add('windDisplay');
weatherEmoji.classList.add('weatherEmoji');

card.appendChild(cityDisplay);
card.appendChild(tempDisplay);
card.appendChild(descriptionDisplay);
card.appendChild(humidityDisplay);
card.appendChild(windDisplay);
card.appendChild(weatherEmoji);
}

function getweatherEmoji(weatherId){
    if(weatherId >= 200 && weatherId < 300){
        return '⛈️'; // Thunderstorm
    }
    else if(weatherId >= 300 && weatherId < 500){
        return '🌦️'; // Drizzle
    }
    else if(weatherId >= 500 && weatherId < 600){
        return '🌧️'; // Rain
    }
    else if(weatherId >= 600 && weatherId < 700){
        return '❄️'; // Snow
    }
    else if(weatherId >= 700 && weatherId < 800){
        return '🌫️'; // Atmosphere
    }
    else if(weatherId === 800){
        return '☀️'; // Clear
    }

}

function displayError(message){

    const errorDisplay = document.createElement('p');
    errorDisplay.textContent = message;
    errorDisplay.classList.add('error');

    card.textContent = '';
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}