import axios from "axios";
import { useCallback, useState } from "react";
import { ENV } from "./../config/env";
import { useWeatherCache } from "./useWeatherCache";

export type WeatherData = {
    [key: string]: any;
};

export function useWeatherData() {
    const [weatherData, setWeatherData] = useState<WeatherData | null>(
        null
    );
    const [error, setError] = useState<string | null>(null);
    const { getFromCache, saveToCache } = useWeatherCache();

    const getGeo = useCallback(
        async (name: string): Promise<WeatherData[]> => {
            const geoUrl: string = `${ENV.GEO_BASE_URL}/direct?q=${name}&limit=5&appid=${ENV.WEATHER_API_KEY}`;
            const { data } = await axios.get<WeatherData[]>(geoUrl);
            return data;
        },
        []
    );

    const fetchWeather = useCallback(
        async (cityName: string | undefined) => {
            if (!cityName?.trim()) return;

            setError(null);

            const cachedData = getFromCache(cityName);
            if (cachedData) {
                setWeatherData(cachedData);
                return cachedData;
            }

            try {
                const cityInfo = await getGeo(cityName);

                if (!cityInfo || cityInfo.length === 0) {
                    throw new Error("City not found");
                }

                const weatherUrl: string = `${ENV.WEATHER_BASE_URL}/weather?units=metric&lat=${cityInfo[0]["lat"]}&lon=${cityInfo[0]["lon"]}&appid=${ENV.WEATHER_API_KEY}`;
                const { data } = await axios.get<WeatherData>(weatherUrl);

                saveToCache(cityName, data);
                setWeatherData(data);
                return data;
            } catch (err: any) {
                const errorMessage =
                    err.response?.status === 404
                        ? "City not found"
                        : err.message || "An error occurred.";

                setError(errorMessage);
                throw err;
            }
        },
        [getGeo, getFromCache, saveToCache]
    );

    return {
        weatherData,
        error,
        fetchWeather,
    };
}
