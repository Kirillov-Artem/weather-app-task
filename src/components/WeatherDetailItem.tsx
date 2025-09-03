import React from "react";

const WeatherDetailItem: React.FC<{
    icon: string;
    value: string;
    label: string;
}> = ({ icon, value, label }) => {
    return (
        <div className="flex gap-[10px]">
            <img src={icon} className="w-[36px] h-[36px]" alt={label} />
            <div className="font-extralight text-left">
                <div className="text-[20px]">{value}</div>
                <div className="text-[14px] whitespace-nowrap">
                    {label}
                </div>
            </div>
        </div>
    );
};

export default WeatherDetailItem;
