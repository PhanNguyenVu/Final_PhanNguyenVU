import React, { useState } from 'react';
import { Input, Spin, Alert } from 'antd';
import 'antd/dist/reset.css';
import axios from 'axios';
import WeatherCurrent from './EndReactJS/WeatherCurrent';
import WeatherForecast from './EndReactJS/WeatherForecast';

const { Search } = Input;

const apiKey = '033a175bff394c91ac880224250908';

interface WeatherData {
  location?: {
    name: string;
  };
  current?: {
    temp_c: number;
    humidity: number;
    condition: {
      text: string;
      icon: string;
    };
  };
}

const App: React.FC = () => {
  const [city, ] = useState("Da Nang");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (cityName: string) => {
    if (!apiKey) {
      alert('API key bị thiếu!');
      return;
    }
    if (!cityName) {
      alert('Vui lòng nhập tên thành phố.');
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}&aqi=no&lang=vi`;
      const response = await axios.get<WeatherData>(url);
      setWeather(response.data);
    } catch {
      setError('Không thể lấy dữ liệu thời tiết. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        backdropFilter: 'blur(8px)',
        backgroundImage: 'url("https://i.pinimg.com/736x/01/4a/88/014a88d0d794329eb705468b864d763f.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      className="p-6"
    >
      <div className="max-w-4xl mx-auto rounded-xl p-6 backdrop-blur-3xl shadow-lg bg-opacity-30">
        <h1 className="text-3xl font-bold text-center text-neutral-800 mb-6">
          DỰ BÁO THỜI TIẾT
        </h1>

        <Search
          placeholder="Nhập tên thành phố"
          enterButton="Tìm kiếm "
          size="large"
          onSearch={(value) => fetchWeather(value)}
          disabled={loading}
          loading={loading}
          className="mb-6"
        />

        {loading && <Spin size="large" style={{ margin: 20 }} />}

        {error && (
          <Alert
            message="Lỗi"
            description={error}
            type="error"
            showIcon
            style={{ marginTop: 20 }}
          />
        )}

        {weather && weather.location && weather.current && (
        <div className="">
          <WeatherCurrent cityName={city}/>
          <WeatherForecast />
        </div>
        )}

      </div>
    </div>
  );
};

export default App;