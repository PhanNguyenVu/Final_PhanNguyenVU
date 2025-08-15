import React, { useEffect, useState } from 'react';

interface WeatherCondition {
  text: string;
  icon: string;
}

interface CurrentWeather {
  temp_c: number;
  feelslike_c: number;
  humidity: number;
  wind_kph: number;
  condition: WeatherCondition;
}

interface WeatherCurrentProps {
  cityName: string;
}

const WeatherCurrent: React.FC<WeatherCurrentProps> = ({ cityName }) => {
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchWeather = async () => {


      setLoading(true);
      setError(null);

      const url = `https://api.weatherapi.com/v1/forecast.json?key=033a175bff394c91ac880224250908&q=${cityName}&days=1&aqi=no&alerts=no&lang=vi`;

      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setWeather(data.current);
      } catch (err) {
        if (err instanceof Error) {
          console.error(err);
          setError(err.message);
        } else {
          setError("Unknown error");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [cityName]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-48">
        <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 text-center mt-4">
        Lỗi khi lấy dữ liệu thời tiết: {error}
      </div>
    );
  }

  if (!weather) {
    return null;
  }

  return (
    <div className="max-w-lg mx-auto bg-neutral-800 shadow-lg rounded-lg p-6 mt-6 text-black">
      <h2 className="text-xl font-semibold mb-4 text-center text-neutral-500">{cityName}</h2>
      <div className="flex items-center justify-center space-x-4">
        <img
          src={`https:${weather.condition.icon}`}
          alt={weather.condition.text}
          className="w-16 h-16"
        />
        <div>
          <div className="text-4xl font-bold text-orange-300 ">{weather.temp_c}°C</div>
          <div className="text-lg text-neutral-300 ">
            {weather.condition.text} · Cảm giác: {weather.feelslike_c}°C
          </div>
          <div className="text-sm text-neutral-400">
            Độ ẩm: {weather.humidity}% · Gió: {weather.wind_kph} km/h
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCurrent;