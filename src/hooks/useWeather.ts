import { useState, useEffect, useRef } from "react";

interface WeatherData {
  temperature: number | null;
  isLoading: boolean;
  error: string | null;
}

interface Coordinates {
  latitude: number;
  longitude: number;
}

export const useWeather = (refreshInterval = 600000): WeatherData => {
  const [temperature, setTemperature] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const coordsRef = useRef<Coordinates | null>(null);

  useEffect(() => {
    const fetchWeather = async (latitude: number, longitude: number) => {
      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch weather data");
        }

        const data = await response.json();
        setTemperature(Math.round(data.current.temperature_2m));
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch weather");
      } finally {
        setIsLoading(false);
      }
    };

    const getLocationAndWeather = () => {
      // Use cached coordinates if available
      if (coordsRef.current) {
        fetchWeather(coordsRef.current.latitude, coordsRef.current.longitude);
        return;
      }

      if (!navigator.geolocation) {
        setError("Geolocation not supported");
        setIsLoading(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Cache coordinates
          coordsRef.current = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          fetchWeather(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          setError(`Location error: ${err.message}`);
          setIsLoading(false);
        },
        {
          enableHighAccuracy: false,
          timeout: 10000,
          maximumAge: 300000,
        }
      );
    };

    getLocationAndWeather();

    const interval = setInterval(getLocationAndWeather, refreshInterval);

    return () => clearInterval(interval);
  }, [refreshInterval]);

  return { temperature, isLoading, error };
};
