import  { useEffect, useState } from "react";

interface ForecastDay {
  date: string;
  day: {
    maxtemp_c: number;
    mintemp_c: number;
    condition: {
      text: string;
      icon: string;
    };
  };
}

export default function WeatherForecast() {
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          "https://api.weatherapi.com/v1/forecast.json?key=033a175bff394c91ac880224250908&q="+ `Da Nang` +"&days=5&aqi=no&alerts=no&lang=vi"
        );
        const data = await res.json();
        setForecast(data.forecast.forecastday);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching weather:", error);
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) {
    return <div className="text-center mt-10">Đang tải dữ liệu...</div>;
  }

  return (
    <div className="" style={{ color: 'black' }}>
      <h2 className="text-2xl font-bold text-center mb-6 text-neutral-800">
        Dự báo thời tiết 5 ngày - Đà Nẵng
      </h2>
      <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2 ">
        {forecast.map((day) => (
          <div
            key={day.date}
            className="bg-neutral-800 rounded-2xl shadow p-3 text-center border flex flex-col items-center justify-center"
          >
            <h3 className="text-lg font-semibold mb-1 text-neutral-500 ">
              {new Date(day.date).toLocaleDateString("vi-VN", {
                weekday: "long",
                day: "2-digit",
                month: "2-digit",
              })}
            </h3>
            <img
              src={day.day.condition.icon}
              alt={day.day.condition.text}
              className="mx-auto text-xs"
            />
            <p className="capitalize text-neutral-300 mb-1">{day.day.condition.text}</p>
            <p className="text-orange-300 font-bold ">
              {day.day.maxtemp_c}°C
            </p>
            <p className="text-blue-300">
              {day.day.mintemp_c}°C
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}