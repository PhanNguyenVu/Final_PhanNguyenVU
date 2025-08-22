import React, { useEffect, useState } from "react";

const KEY = "9af358db5b847204bdae1a5ddb14cdcd";

interface Props {
  city: string;
  lat: number;
  lon: number;
}

interface Item {
  dt: number;
  dt_txt: string;
  main: { temp: number; temp_min: number; temp_max: number };
  weather: { description: string; icon: string }[];
}

interface ForecastResp {
  list: Item[];
}

const WeatherForecast: React.FC<Props> = ({ city, lat, lon }) => {
  const [days, setDays] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchForecast = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${KEY}&units=metric&lang=vi`
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json: ForecastResp = await res.json();
        const daily = json.list
          .filter((i) => i.dt_txt.includes("12:00:00"))
          .slice(0, 5);
        setDays(daily);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };
    fetchForecast();
  }, [lat, lon]);

  if (loading) return <div>Đang tải dự báo...</div>;
  if (error) return <div className="text-red-400">Lỗi: {error}</div>;

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold mb-3 text-center">
        5 ngày tới — {city}
      </h3>
      <div className="space-y-3">
        {days.map((d) => {
          const w = d.weather[0];
          return (
            <div
              key={d.dt}
              className="flex items-center justify-between bg-neutral-800 rounded-xl px-4 py-3"
            >
              <div className="w-32">
                {new Date(d.dt * 1000).toLocaleDateString("vi-VN", {
                  weekday: "long",
                  day: "2-digit",
                  month: "2-digit",
                })}
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={`https://openweathermap.org/img/wn/${w.icon}.png`}
                  alt={w.description}
                  className="w-8 h-8"
                />
                <span className="capitalize text-neutral-300">{w.description}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-yellow-300 font-bold">
                  {Math.round(d.main.temp_max)}°C
                </span>
                <span className="text-blue-300">
                  {Math.round(d.main.temp_min)}°C
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeatherForecast;
