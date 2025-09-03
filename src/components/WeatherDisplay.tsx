import WeatherIcon from "./WeatherIcon";

interface WeatherDisplayProps {
    weatherData: any;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({
    weatherData,
}) => {
    return (
        <section
            className="flex flex-col items-center mb-[60px]"
            aria-live="polite"
        >
            <WeatherIcon
                type={weatherData?.weather[0].main}
                alt={`Weather condition: ${
                    weatherData?.weather[0].main || "unknown"
                }`}
                className="w-[128px] mb-[15px]"
            />

            <div className="text-[56px] font-bold">
                {weatherData?.main?.temp !== undefined
                    ? `${Math.round(Number(weatherData.main.temp))}°C`
                    : "-"}
            </div>
            <div className="text-[38px] font-[500]">
                {weatherData == undefined
                    ? "Select the city"
                    : weatherData?.name}
            </div>
        </section>
    );
};

export default WeatherDisplay;
