import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { useState } from 'react';

export default function SearchBox({ updateWeatherInfo }) {
    let [city, setCity] = useState("")
    let [error, setError] = useState(false)
    // const API_URL = "http://api.openweathermap.org/geo/1.0/direct?q={city name},{state code},{country code}&limit={limit}&appid={API key}"
    const API_URL = "https://api.openweathermap.org/data/2.5/weather"
    const API_KEY = "fd0896e096b945a7b23e8ce74be7ae88";

    let getWeatherInfo = async () => {
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
            let jsonResponse = await response.json()
            console.log(jsonResponse);
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description
            }
            console.log(result);
            return result
        } catch (err) {
            if (err) throw err
        }
    }

    let handleCity = (event) => {
        setCity(event.target.value)
    }

    let handleSubmit = async (event) => {
        try {
            event.preventDefault()
            console.log(city);
            setCity("")
            let weatherResult = await getWeatherInfo()
            updateWeatherInfo(weatherResult)
        } catch (err) {
            console.log(err);
            setError(true)
        }
    }


    return (
        <div>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleCity} /><br />
                {error && <p style={{ color: "red" }}>No such place exist</p>} <br />
                <Button variant="contained" type='submit' startIcon={<SearchOutlinedIcon />}>
                    Search
                </Button>
            </form>
        </div>
    );
}