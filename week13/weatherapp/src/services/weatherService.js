import axios from "axios";

const API_KEY = "7a413a646081668fc2781e25c9e55b1a";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// Current Weather
export const getCurrentWeather = async (city) => {
  const res = await axios.get(
    `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  return res.data;
};

// Forecast (for graph)
export const getForecast = async (city) => {
  const res = await axios.get(
    `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
  );
  return res.data;
};