const apiKey = "8b278fe9819cba0d9fe6e74c96420f13";

document.querySelector("#btn").addEventListener("click", function () {
    const city = document.querySelector("#city").value.trim();
    const error = document.querySelector("#error");
    const card = document.querySelector("#weatherCard");

    if (city === "") {
        error.textContent = "Please enter a city name!";
        card.style.display = "none";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            console.log(response);
            
            if (!response.ok) {
                throw new Error("City not found!");
            }
            return response.json();
        })
        .then(data => {
            error.textContent = "";
            card.style.display = "block";

            document.querySelector("#cityName").innerText = data.name;
            document.querySelector("#temp").innerText = "Temperature: " + data.main.temp + "°C";
            document.querySelector("#humidity").innerText = "Humidity: " + data.main.humidity + "%";
            document.querySelector("#condition").innerText = "Condition: " + data.weather[0].main;
        })
        .catch(err => {
            error.textContent = err.message;
            card.style.display = "none";
        });
});
