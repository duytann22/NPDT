"use client";

import { useEffect, useState } from "react";
import { getWeather } from "@/services/weatherService";

export default function Weather() {

  const [weather, setWeather] = useState(null);

  useEffect(() => {
    async function load() {
      const data = await getWeather("Ho Chi Minh");
      setWeather(data);
    }
    load();
  }, []);

  if (!weather) return null;

  return (
    <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-lg text-xs">

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}.png`}
        width={20}
      />

      <span className="font-medium">
        {weather.main.temp}°C
      </span>

    </div>
  );
}