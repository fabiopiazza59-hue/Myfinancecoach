import { NextResponse } from 'next/server';
import axios from 'axios';

export async function GET() {
  const city = process.env.CITY;
  const apiKey = process.env.OPENWEATHERMAP_API_KEY;

  if (!city || !apiKey) {
    return NextResponse.json(
      { error: 'Missing required environment variables.' },
      { status: 500 }
    );
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await axios.get(url);
    const weather = {
      description: response.data.weather[0].description,
      temperature: response.data.main.temp,
      feels_like: response.data.main.feels_like,
      humidity: response.data.main.humidity,
      wind_speed: response.data.wind.speed,
    };
    return NextResponse.json(weather);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: 'Failed to fetch weather data.' },
      { status: 500 }
    );
  }
}
