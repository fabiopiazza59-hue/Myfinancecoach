import { NextResponse } from 'next/server';
import axios from 'axios';

export async function GET() {
  const origin = process.env.HOME_ADDRESS;
  const destination = process.env.OFFICE_ADDRESS;
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;

  if (!origin || !destination || !apiKey) {
    return NextResponse.json(
      { error: 'Missing required environment variables.' },
      { status: 500 }
    );
  }

  const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${origin}&destination=${destination}&mode=bicycling&key=${apiKey}`;

  try {
    const response = await axios.get(url);
    if (response.data.routes.length === 0) {
      return NextResponse.json(
        { error: 'No routes found.' },
        { status: 404 }
      );
    }
    const duration = response.data.routes[0].legs[0].duration.text;
    return NextResponse.json({ duration });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: 'Failed to fetch traffic data.' },
      { status: 500 }
    );
  }
}
