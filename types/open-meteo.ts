// Raw payloads from Open-Meteo. Only the fields SkyCast reads are typed.
export interface OpenMeteoForecast {
  latitude: number;
  longitude: number;
  timezone: string;
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    weather_code: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    pressure_msl: number;
    cloud_cover: number;
    precipitation: number;
    is_day: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    apparent_temperature: number[];
    precipitation_probability: number[];
    precipitation: number[];
    weather_code: number[];
    wind_speed_10m: number[];
    relative_humidity_2m: number[];
    uv_index: number[];
    visibility: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    sunrise: string[];
    sunset: string[];
    precipitation_probability_max: number[];
    precipitation_sum: number[];
    uv_index_max: number[];
    wind_speed_10m_max: number[];
  };
}

export interface OpenMeteoAir {
  current: { time: string; us_aqi: number; pm2_5: number; pm10: number; carbon_monoxide: number; ozone: number; nitrogen_dioxide: number };
  hourly: { time: string[]; us_aqi: number[] };
}

export interface OpenMeteoGeocoding {
  results?: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country: string;
    admin1?: string;
    timezone: string;
  }[];
}
