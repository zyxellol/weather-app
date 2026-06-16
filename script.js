const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherInfo = document.getElementById('weather-info');
const errorMessage = document.getElementById('error-message');

const cityNameEl = document.getElementById('city-name');
const weatherTempEl = document.getElementById('weather-temp');
const weatherDescEl = document.getElementById('weather-desc');
const weatherHumidityEl = document.getElementById('weather-humidity');
const weatherWindEl = document.getElementById('weather-wind');

// Штучна функція-імітатор сервера погоди
function fetchFakeWeather(city) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const cleanCity = city.toLowerCase();
            
            // База даних нашого локального сервера
            if (cleanCity.includes('харків') || cleanCity.includes('kharkiv')) {
                resolve({
                    name: "Харків", country: "Україна", temp: 24, desc: "Ясно ☀️", humidity: 45, wind: 4
                });
            } else if (cleanCity.includes('київ') || cleanCity.includes('kyiv')) {
                resolve({
                    name: "Київ", country: "Україна", temp: 21, desc: "Мінлива хмарність ⛅", humidity: 55, wind: 5
                });
            } else if (cleanCity.includes('львів') || cleanCity.includes('lviv')) {
                resolve({
                    name: "Львів", country: "Україна", temp: 18, desc: "Дощ 🌧️", humidity: 80, wind: 7
                });
            } else {
                // Якщо міста немає в базі — генеруємо випадкову реалістичну погоду для будь-якого іншого міста!
                resolve({
                    name: city,
                    country: "Світ",
                    temp: Math.floor(15 + Math.random() * 15), // випадково від 15 до 30 градусів
                    desc: "Чудова погода 😎",
                    humidity: Math.floor(40 + Math.random() * 30),
                    wind: Math.floor(2 + Math.random() * 6)
                });
            }
        }, 500); // затримка в пів секунди для імітації завантаження
    });
}

async function getForecast() {
    const cityName = cityInput.value.trim();

    if (cityName === '') {
        alert('Будь ласка, введіть назву міста! ⚠️');
        return;
    }

    try {
        weatherInfo.classList.add('hidden');
        errorMessage.classList.add('hidden');

        // Замість fetch викликаємо наш штучний сервер, але через await!
        const data = await fetchFakeWeather(cityName);

        // Записуємо дані в HTML
        cityNameEl.textContent = data.name + ', ' + data.country;
        weatherTempEl.textContent = data.temp + '°C';
        weatherDescEl.textContent = data.desc;
        weatherHumidityEl.textContent = data.humidity + '%';
        weatherWindEl.textContent = data.wind + ' м/с';

        // Показуємо результат на екрані
        weatherInfo.classList.remove('hidden');

    } catch (error) {
        console.error('Деталі помилки погоди:', error);
        errorMessage.classList.remove('hidden');
    }
}

searchBtn.addEventListener('click', getForecast);

cityInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        getForecast();
    }
});
