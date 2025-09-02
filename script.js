
        const apiKey = 'aca84d74f0a2a856e6d010b6dac4f120';
        
        // Get DOM elements
        const cityInput = document.getElementById('city-input');
        const searchBtn = document.getElementById('search-btn');
        const cityName = document.getElementById('city-name');
        const dateElement = document.getElementById('date');
        const weatherIcon = document.getElementById('weather-icon');
        const temperature = document.getElementById('temperature');
        const weatherType = document.getElementById('weather-type');
        const humidity = document.getElementById('humidity');
        const windSpeed = document.getElementById('wind-speed');
        const errorMessage = document.getElementById('error-message');
        const cityButtons = document.querySelectorAll('.city-btn');
        
        // Set current date
        function setCurrentDate() {
            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            dateElement.textContent = now.toLocaleDateString('en-US', options);
        }
        
        // Fetch weather data from API
        async function getWeatherData(city) {
            // Show loading state
            cityName.textContent = "Loading...";
            weatherType.textContent = "Fetching data";
            temperature.innerHTML = `--<span>°C</span>`;
            humidity.textContent = `--%`;
            windSpeed.textContent = `-- km/h`;
            
            try {
                // API call - Fixed the URL
                const response = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
                );
                
                // Check if response is successful
                if (!response.ok) {
                    throw new Error('City not found');
                }
                
                // Parse response data
                const data = await response.json();
                
                // Hide error message
                errorMessage.style.display = 'none';
                
                // Update UI with weather data
                updateWeatherUI(data);
            } catch (error) {
                // Show error message
                errorMessage.style.display = 'block';
                cityName.textContent = "City Not Found";
                console.error('Error fetching weather data:', error);
            }
        }
        
        // Update UI with weather data
        function updateWeatherUI(data) {
            // Update city name
            cityName.textContent = data.name + ', ' + data.sys.country;
            
            // Update temperature
            temperature.innerHTML = `${Math.round(data.main.temp)}<span>°C</span>`;
            
            // Update weather type
            weatherType.textContent = data.weather[0].main;
            
            // Update humidity
            humidity.textContent = `${data.main.humidity}%`;
            
            // Update wind speed
            windSpeed.textContent = `${data.wind.speed} km/h`;
            
            // Update weather icon based on weather condition
            updateWeatherIcon(data.weather[0].main);
        }
        
        // Update weather icon based on condition
        function updateWeatherIcon(condition) {
            condition = condition.toLowerCase();
            
            if (condition.includes('cloud')) {
                weatherIcon.className = 'fas fa-cloud weather-icon';
            } 
            else if (condition.includes('rain')) {
                weatherIcon.className = 'fas fa-cloud-rain weather-icon';
            } 
            else if (condition.includes('clear')) {
                weatherIcon.className = 'fas fa-sun weather-icon';
            } 
            else if (condition.includes('snow')) {
                weatherIcon.className = 'fas fa-snowflake weather-icon';
            }
             else if (condition.includes('thunder')) {
                weatherIcon.className = 'fas fa-bolt weather-icon';
            }
             else if (condition.includes('drizzle')) {
                weatherIcon.className = 'fas fa-cloud-sun-rain weather-icon';
            } 
            else if (condition.includes('mist') || condition.includes('fog')) {
                weatherIcon.className = 'fas fa-smog weather-icon';
            } 
            else {
                weatherIcon.className = 'fas fa-cloud weather-icon';
            }
        }
        
        // Event listener for search button
        searchBtn.addEventListener('click', () => {
            const city = cityInput.value.trim();
            if (city) {
                getWeatherData(city);
            }
        });
        
        // Event listener for Enter key in input field
        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const city = cityInput.value.trim();
                if (city) {
                    getWeatherData(city);
                }
            }
        });
        
        // Event listeners for popular city buttons
        cityButtons.forEach(button => {
            button.addEventListener('click', () => {
                const city = button.getAttribute('data-city');
                cityInput.value = city;
                getWeatherData(city);
            });
        });
        
        // Initialize app with default city and current date
        setCurrentDate();
        getWeatherData('Mumbai');