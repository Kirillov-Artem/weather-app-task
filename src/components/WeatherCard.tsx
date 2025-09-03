import WeatherSearch from "./WeatherSearch";
import WeatherDisplay from "./WeatherDisplay";
import WeatherDetails from "./WeatherDetails";
import { useWeatherData } from "../hooks/useWeatherData";

const WeatherCard = () => {
    const { weatherData, error, fetchWeather } = useWeatherData();
    return (
        <>
            <main className="w-80 rounded-2xl bg-gradient-to-br from-[#42d2a6] from-[4.7%] to-[#007991] to-[95.98%] bg-[#389196] flex flex-col p-6 text-center">
                <WeatherSearch fetchWeather={fetchWeather} />
                {error && (
                    <div className="text-red-500">Ошибка: {error}</div>
                )}
                <WeatherDisplay weatherData={weatherData} />
                <WeatherDetails
                    humidity={weatherData?.main?.humidity}
                    windSpeed={weatherData?.wind?.speed}
                />
            </main>
        </>
    );
};

export default WeatherCard;
