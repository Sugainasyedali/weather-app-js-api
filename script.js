let btn = document.getElementById("btn");

btn.addEventListener("click", function () {
    async function run() {
        let cityenter = document.getElementById("cityenter");
        let input = cityenter.value.trim();

        let temperature = document.getElementById("temperature");
        let cityname = document.getElementById("cityname");
        let weathercondition = document.getElementById("weathercondition");

        if (input === "") {
            cityname.textContent = "empty input enter your place";
            return;
        }

        try {
            let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=YOUR_API_KEY&units=metric`);

            let data = await response.json();

            temperature.textContent = data.main.temp;
            cityname.textContent = data.name;
            weathercondition.textContent = data.weather[0].main;

        } catch {
            cityname.textContent = "error has appeared in fetch";
        }
    }

    run();
});