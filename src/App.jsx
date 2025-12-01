import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  // داده شبیه‌سازی شده
  const fakeWeatherData = {
    London: { temp: 18, condition: "Cloudy" },
    Paris: { temp: 22, condition: "Sunny" },
    Tokyo: { temp: 25, condition: "Rainy" },
  };

  const getWeather = () => {
    if (city.trim() === "") return;
    const data = fakeWeatherData[city];
    setWeather(data || { temp: "-", condition: "Unknown city" });
  };

  return (
    <div className="min-h-screen bg-blue-100 flex flex-col items-center justify-start p-6">
      <h1 className="text-3xl font-bold mb-4">Weather App</h1>
      <div className="flex mb-4">
        <input
          className="border p-2 rounded-l"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
        />
        <button
          className="bg-green-500 text-white px-4 rounded-r hover:bg-green-600"
          onClick={getWeather}
        >
          Get Weather
        </button>
      </div>
      {weather && (
        <div className="bg-white p-4 rounded shadow w-full max-w-md text-center">
          <h2 className="text-xl font-semibold mb-2">{city}</h2>
          <p className="text-lg">Temperature: {weather.temp}°C</p>
          <p className="text-lg">Condition: {weather.condition}</p>
        </div>
      )}
    </div>
  );
}
