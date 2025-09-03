import ClearIcon from "./../img/weather/clear.png";
import CloudsIcon from "./../img/weather/clouds.png";
import RainIcon from "./../img/weather/rain.png";
import SnowIcon from "./../img/weather/snow.png";
import Mist from "./../img/weather/mist.png";
import Drizzle from "./../img/weather/drizzle.png";

interface WeatherIconProps {
    type: string;
    alt: string;
    className: string;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({
    type,
    alt,
    className,
}) => {
    let src;
    switch (type) {
        case "Clear":
            src = ClearIcon;
            break;
        case "Clouds":
            src = CloudsIcon;
            break;
        case "Rain":
            src = RainIcon;
            break;
        case "Snow":
            src = SnowIcon;
            break;
        case "Mist":
            src = Mist;
            break;
        case "Drizzle":
            src = Drizzle;
            break;
        default:
            src = ClearIcon;
    }
    return <img src={src} alt={alt} className={className} />;
};
export default WeatherIcon;
