import WeatherDetailItem from "./WeatherDetailItem";
import Humidity from "./../img/ui/humidity.svg";
import WindSpeed from "./../img/ui/wind-speed.svg";

interface WeatherDetailsProps {
    humidity?: number;
    windSpeed?: number;
}

const WeatherDetails: React.FC<WeatherDetailsProps> = ({
    humidity,
    windSpeed,
}) => {
    return (
        <section
            className="flex gap-[50px] justify-center"
            aria-live="polite"
        >
            <WeatherDetailItem
                icon={Humidity}
                value={
                    humidity !== undefined
                        ? `${Math.round(Number(humidity))}%`
                        : "-"
                }
                label="Humidity"
            />
            <WeatherDetailItem
                icon={WindSpeed}
                value={
                    windSpeed !== undefined
                        ? `${Math.round(Number(windSpeed))} km/h`
                        : "-"
                }
                label="Wind Speed"
            />
        </section>
    );
};

export default WeatherDetails;
