import React, { useState, useEffect } from "react";
import { Input, message } from "antd";
import "antd/dist/reset.css";
import WeatherCurrent from "./AppWeather/WeatherCurrent";
import WeatherForecast from "./AppWeather/WeatherForecast";

const { Search } = Input;
const OPENWEATHER_API_KEY = "9af358db5b847204bdae1a5ddb14cdcd";

interface CityInfo {
  name: string;
  lat: number;
  lon: number;
}

const LOCAL_KEY = "weather_cities";

const App: React.FC = () => {
  const [cities, setCities] = useState<CityInfo[]>([]);
  const [loading, setLoading] = useState(false);

  // load từ localStorage
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_KEY);
    if (stored) {
      try {
        setCities(JSON.parse(stored) as CityInfo[]);
      } catch {
        setCities([]);
      }
    }
  }, []);

  // lưu vào localStorage khi thay đổi
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(cities));
  }, [cities]);

  // search thành phố -> lấy lat/lon
  const handleSearch = async (cityName: string) => {
    const name = cityName.trim();
    if (!name) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
          name
        )}&limit=1&appid=${OPENWEATHER_API_KEY}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: Array<{ name: string; lat: number; lon: number }> =
        await res.json();

      if (!Array.isArray(data) || data.length === 0) {
        message.error("Không tìm thấy thành phố này!");
        return;
      }

      const { lat, lon, name: apiName } = data[0];

      // chống trùng
      const existed = cities.some(
        (c) =>
          c.name.toLowerCase() === apiName.toLowerCase() &&
          c.lat === lat &&
          c.lon === lon
      );
      if (existed) {
        message.info("Thành phố đã có trong danh sách!");
        return;
      }

      setCities((prev) => [...prev, { name: apiName, lat, lon }]);
      message.success(`Đã thêm ${apiName} vào danh sách!`);
    } catch (error: unknown) {
      message.error(
        error instanceof Error ? error.message : "Lỗi khi tìm kiếm thành phố!"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = (name: string, lat: number, lon: number) => {
    setCities((prev) => prev.filter((c) => !(c.name === name && c.lat === lat && c.lon === lon)));
  };

  return (
    <div
      className="w-screen min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex flex-col"
      style={{ height: "100vh" }}
    >
      {/* Header */}
      <header className="p-6 text-center bg-neutral-450 shadow-lg w-full">
        <h1 className="text-4xl font-bold tracking-wide">
          🌍 Ứng dụng dự báo thời tiết
        </h1>
        <p className="text-neutral-400 text-sm mt-2">
          Xem thời tiết hiện tại và dự báo 5 ngày
        </p>
        <div className="mt-4 flex justify-center px-4">
          <Search
            placeholder="Nhập tên thành phố (VD: Bangkok, Da Nang, Ha Noi)"
            enterButton="Tìm kiếm"
            size="large"
            loading={loading}
            onSearch={handleSearch}
            className="w-full max-w-3xl"
          />
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex flex-col gap-6 px-6 pb-6 w-full">
        {cities.length === 0 && (
          <div className="text-center text-neutral-400 mt-10">
            Hãy tìm kiếm tên thành phố để xem thời tiết!
          </div>
        )}

        {cities.map((city) => (
          <div
            key={`${city.name}-${city.lat}-${city.lon}`}
            className="flex flex-row gap-6 w-full mb-8"
          >
            {/* hiện tại */}
            <section className="flex-1 bg-neutral-900 rounded-2xl shadow-xl flex items-center justify-center">
              <WeatherCurrent
                cityName={city.name}
                lat={city.lat}
                lon={city.lon}
              />
            </section>

            {/* dự báo */}
            <aside className="flex-1 bg-neutral-900 rounded-2xl shadow-xl p-4">
              <WeatherForecast city={city.name} lat={city.lat} lon={city.lon} />
            </aside>

            {/* remove */}
            <button
              className="ml-2 px-4 h-12 self-center bg-red-600 hover:bg-red-500 rounded-lg"
              onClick={() => handleRemove(city.name, city.lat, city.lon)}
            >
              Xóa
            </button>
          </div>
        ))}
      </main>

      <footer className="text-center p-4 bg-neutral-950 text-neutral-500 text-sm w-full">
        © {new Date().getFullYear()} WeatherApp · Dữ liệu từ OpenWeather
      </footer>
    </div>
  );
};

export default App;

