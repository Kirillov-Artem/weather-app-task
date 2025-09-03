import React, { useState } from "react";
import SearchBtn from "./../img/ui/search.svg";
import type { WeatherData } from "../hooks/useWeatherData";

interface WeatherSearchProps {
    fetchWeather: (
        cityName: string | undefined
    ) => Promise<WeatherData | undefined>;
}

const WeatherSearch: React.FC<WeatherSearchProps> = ({ fetchWeather }) => {
    const [cityName, setCityName] = useState<string | undefined>();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await fetchWeather(cityName);
        } catch (err) {
            console.error("Ошибка:", err);
        }
    };
    return (
        <form
            onSubmit={handleSubmit}
            action=""
            className="w-[280px] h-[40px] mb-5 flex items-center bg-white rounded-[60px]"
        >
            <input
                type="text"
                className="text-black flex-1 pl-[20px] placeholder:opacity-50 placeholder:text-black"
                placeholder="Enter city name"
                aria-label="City name"
                onChange={(e) => setCityName(e.target.value)}
            />
            <button className="p-[8px]" aria-label="Get weather forecast">
                <img src={SearchBtn} alt="Seacrh" />
            </button>
        </form>
    );
};

export default WeatherSearch;
