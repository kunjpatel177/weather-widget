import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp() {
    let [weatherInfo, setWeatherInfo] = useState({
        city: "Gandhinagar",
        temp: 24.18,
        tempMin: 21.59,
        tempMax: 24.18,
        humidity: 40,
        feelsLike: 23.7,
        weather: "clear sky"
    })

    let updateInfo = (weatherResult) => {
        setWeatherInfo(weatherResult)
    }

    return (
        <div className="main-app" style={{ textAlign: "center" }}>
            <h1 style={{marginTop:"60px"}}>Weather App</h1>
            <SearchBox updateWeatherInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}