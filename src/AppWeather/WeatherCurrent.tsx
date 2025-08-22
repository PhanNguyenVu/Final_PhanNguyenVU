import React, { useEffect, useState } from "react";

const KEY = "9af358db5b847204bdae1a5ddb14cdcd";

interface Props {
  cityName: string;
  lat: number;
  lon: number;
}

interface OWWeather {
  weather: { description: string; icon: string }[];
  main: { temp: number; feels_like: number; humidity: number; pressure: number };
  wind: { speed: number };
  dt: number;
}

const WeatherCurrent: React.FC<Props> = ({ cityName, lat, lon }) => {
  const [data, setData] = useState<OWWeather | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCurrent = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${KEY}&units=metric&lang=vi`
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json: OWWeather = await res.json();
        setData(json);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    fetchCurrent();
  }, [lat, lon]);

  if (loading) return <div className="p-6">Đang tải...</div>;
  if (error) return <div className="p-6 text-red-400">Lỗi: {error}</div>;
  if (!data) return null;

  const w = data.weather[0];
  return (
    <div className="w-full p-6">
      <h2 className="text-center text-xl mb-4">{cityName}</h2>
      <div className="flex flex-col items-center">
        <img
          src={`https://openweathermap.org/img/wn/${w.icon}@2x.png`}
          alt={w.description}
          className="w-20 h-20"
        />
        <div className="text-5xl font-bold">{Math.round(data.main.temp)}°C</div>
        <div className="text-neutral-300">
          {w.description} • Cảm giác: {Math.round(data.main.feels_like)}°C
        </div>
        <div className="text-neutral-400 text-sm mt-1">
          💨 {data.wind.speed} m/s • 💧 {data.main.humidity}% • ⏲ {new Date(
            data.dt * 1000
          ).toLocaleTimeString("vi-VN")}
        </div>
      </div>
    </div>
  );
};

export default WeatherCurrent;
