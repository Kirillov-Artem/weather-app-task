import { useLocalStorage, useMount } from "@siberiacancode/reactuse";

import type { WeatherData } from "./useWeatherData";

interface CacheItem {
    data: WeatherData;
    expiresAt: number;
}

const CACHE_EXPIRATION_TIME = 10 * 60 * 1000;

export const useWeatherCache = () => {
    const { value: cache, set: setCache } = useLocalStorage<
        Record<string, CacheItem>
    >("weather_cache", {});

    useMount(() => {
        const currentTime = Date.now();
        const updatedCache: Record<string, CacheItem> = {};

        Object.entries(cache || {}).forEach(([key, item]) => {
            if (item.expiresAt > currentTime) {
                updatedCache[key] = item;
            }
        });

        if (
            Object.keys(updatedCache).length !==
            Object.keys(cache || {}).length
        ) {
            setCache(updatedCache);
        }
    });

    const getFromCache = (city: string): WeatherData | null => {
        const cachedItem = cache?.[city];
        if (cachedItem && cachedItem.expiresAt > Date.now()) {
            return cachedItem.data;
        }
        return null;
    };

    const saveToCache = (city: string, data: WeatherData) => {
        const cacheItem: CacheItem = {
            data,
            expiresAt: Date.now() + CACHE_EXPIRATION_TIME,
        };

        setCache({
            ...cache,
            [city]: cacheItem,
        });
    };

    return {
        getFromCache,
        saveToCache,
        cache,
    };
};
