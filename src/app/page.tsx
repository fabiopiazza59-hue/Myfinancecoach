"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';

interface TrafficData {
  duration: string;
}

interface WeatherData {
  description: string;
  temperature: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
}

export default function Home() {
  const [traffic, setTraffic] = useState<TrafficData | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trafficRes, weatherRes] = await Promise.all([
          axios.get('/api/traffic'),
          axios.get('/api/weather'),
        ]);
        setTraffic(trafficRes.data);
        setWeather(weatherRes.data);
      } catch (err) {
        setError('Failed to fetch data. Make sure you have set up your .env.local file correctly.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-100">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Bike Commute Dashboard</h1>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {traffic && (
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Traffic Information</h2>
            <p className="text-lg">Bike ride to the office: <strong>{traffic.duration}</strong></p>
          </div>
        )}

        {weather && (
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Weather Information</h2>
            <p className="capitalize"><strong>Description:</strong> {weather.description}</p>
            <p><strong>Temperature:</strong> {weather.temperature}°C</p>
            <p><strong>Feels like:</strong> {weather.feels_like}°C</p>
            <p><strong>Humidity:</strong> {weather.humidity}%</p>
            <p><strong>Wind speed:</strong> {weather.wind_speed} m/s</p>
          </div>
        )}
      </div>
    </main>
  );
}
