# Bike Commute Dashboard

This is a simple web application that displays the bike travel time from your home to your office and the current weather conditions.

## Features

-   Fetches real-time bike travel time using the Google Maps Directions API.
-   Fetches current weather conditions using the OpenWeatherMap API.
-   Simple and clean user interface.

## Getting Started

### Prerequisites

-   Node.js (v18 or later)
-   npm

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository_url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd <project_directory>
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

### Configuration

1.  Create a `.env.local` file in the root of the project by copying the example file:
    ```bash
    cp .env.local.example .env.local
    ```
2.  Open the `.env.local` file and add your API keys and addresses:

    ```
    # Google Maps API Key
    GOOGLE_MAPS_API_KEY=YOUR_GOOGLE_MAPS_API_KEY

    # Home and Office Addresses
    HOME_ADDRESS="Your Home Address"
    OFFICE_ADDRESS="Your Office Address"

    # OpenWeatherMap API Key
    OPENWEATHERMAP_API_KEY=YOUR_OPENWEATHERMAP_API_KEY

    # City for weather forecast
    CITY="Your City"
    ```

    -   You can get a Google Maps API key from the [Google Cloud Console](https://console.cloud.google.com/). Make sure to enable the "Directions API".
    -   You can get an OpenWeatherMap API key from [OpenWeatherMap](https://openweathermap.org/appid).

### Running the Development Server

Once you have configured your environment variables, you can run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
