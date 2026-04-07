import { useState } from "react";
import axios from "axios";
import type { WeatherData } from "../Types/weather";

export default function Weather() {
  const [city, setCity] = useState<string>("");
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await axios.get<WeatherData>(
        "https://api.openweathermap.org/data/2.5/weather",
        {
          params: {
            q: city,
            appid: "121e88f5e65f8cc40dbe268571638ca0",
            units: "metric",
          },
        }
      );

      setData(res.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "City not found");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-blue-400 flex justify-center items-center">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-[400px] text-center">

        <h2 className="text-xl font-bold mb-4">Weather App</h2>

        <div className="flex gap-2 mb-4">
          <input
            className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button
            onClick={fetchWeather}
            disabled={loading}
            className={`px-4 rounded text-white transition 
              ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"}`}
          >
            {loading ? "..." : "Search"}
          </button>
        </div>

        {error && (
          <p className="text-red-500 mb-2">{error}</p>
        )}

        {loading && (
          <p className="text-gray-500 animate-pulse">Fetching weather...</p>
        )}

        {!loading && data && (
          <div className="mt-4">

            <h3 className="text-lg font-semibold">{data.name}</h3>

            <p className="text-4xl font-bold my-2">
              {Math.round(data.main.temp)}°C
            </p>

            <p className="capitalize text-gray-600">
              {data.weather[0].description}
            </p>

            <img
              className="mx-auto mt-2"
              src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

          </div>
        )}
      </div>
    </div>
  );
}