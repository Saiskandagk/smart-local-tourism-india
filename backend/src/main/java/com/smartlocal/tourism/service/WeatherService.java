package com.smartlocal.tourism.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class WeatherService {

    @Value("${app.weather.openweather-api-key:}")
    private String openWeatherApiKey;

    private final RestTemplate restTemplate = new RestTemplate();

    @SuppressWarnings("unchecked")
    public Map<String, Object> getWeather(double lat, double lon, String locationName) {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("location", locationName != null ? locationName : "Karnataka");
        result.put("latitude", lat);
        result.put("longitude", lon);

        // 1. Use OpenWeatherMap if API key is configured
        if (openWeatherApiKey != null && !openWeatherApiKey.isBlank()) {
            try {
                String currentUrl = String.format(Locale.US,
                        "https://api.openweathermap.org/data/2.5/weather?lat=%.4f&lon=%.4f&units=metric&appid=%s",
                        lat, lon, openWeatherApiKey);
                Map<String, Object> owm = restTemplate.getForObject(currentUrl, Map.class);
                if (owm != null && owm.containsKey("main")) {
                    Map<String, Object> main = (Map<String, Object>) owm.get("main");
                    List<Map<String, Object>> weatherList = (List<Map<String, Object>>) owm.get("weather");
                    Map<String, Object> wind = (Map<String, Object>) owm.get("wind");

                    result.put("provider", "OpenWeatherMap");
                    result.put("temperature", ((Number) main.get("temp")).doubleValue());
                    result.put("feelsLike", ((Number) main.get("feels_like")).doubleValue());
                    result.put("humidity", ((Number) main.get("humidity")).intValue());
                    result.put("windSpeed", wind != null ? ((Number) wind.get("speed")).doubleValue() * 3.6 : 10.0);
                    result.put("condition", weatherList != null && !weatherList.isEmpty()
                            ? String.valueOf(weatherList.get(0).get("main"))
                            : "Clear");
                    result.put("forecast", fetchOpenMeteoForecastOnly(lat, lon));
                    return result;
                }
            } catch (Exception ignored) {
                // Fall back to Open-Meteo seamlessly
            }
        }

        // 2. Live Open-Meteo Weather API (zero key required, real live data)
        try {
            String url = String.format(Locale.US,
                    "https://api.open-meteo.com/v1/forecast?latitude=%.4f&longitude=%.4f" +
                    "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m" +
                    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
                    "&timezone=Asia%%2FKolkata&forecast_days=5",
                    lat, lon);

            Map<String, Object> om = restTemplate.getForObject(url, Map.class);
            if (om != null && om.containsKey("current")) {
                Map<String, Object> current = (Map<String, Object>) om.get("current");
                int code = ((Number) current.get("weather_code")).intValue();

                result.put("provider", "Open-Meteo Live");
                result.put("temperature", ((Number) current.get("temperature_2m")).doubleValue());
                result.put("feelsLike", ((Number) current.get("apparent_temperature")).doubleValue());
                result.put("humidity", ((Number) current.get("relative_humidity_2m")).intValue());
                result.put("windSpeed", ((Number) current.get("wind_speed_10m")).doubleValue());
                result.put("condition", mapWeatherCode(code));
                result.put("forecast", parseDailyForecast((Map<String, Object>) om.get("daily")));
                return result;
            }
        } catch (Exception ignored) {
            // Fallback static climate estimate if completely offline
        }

        result.put("provider", "Offline Estimate");
        result.put("temperature", 24.5);
        result.put("feelsLike", 25.0);
        result.put("humidity", 68);
        result.put("windSpeed", 11.2);
        result.put("condition", "Partly Cloudy");
        result.put("forecast", List.of());
        return result;
    }

    @SuppressWarnings("unchecked")
    private List<Map<String, Object>> fetchOpenMeteoForecastOnly(double lat, double lon) {
        try {
            String url = String.format(Locale.US,
                    "https://api.open-meteo.com/v1/forecast?latitude=%.4f&longitude=%.4f" +
                    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
                    "&timezone=Asia%%2FKolkata&forecast_days=5", lat, lon);
            Map<String, Object> om = restTemplate.getForObject(url, Map.class);
            if (om != null && om.containsKey("daily")) {
                return parseDailyForecast((Map<String, Object>) om.get("daily"));
            }
        } catch (Exception ignored) {}
        return List.of();
    }

    @SuppressWarnings("unchecked")
    private List<Map<String, Object>> parseDailyForecast(Map<String, Object> daily) {
        List<Map<String, Object>> list = new ArrayList<>();
        if (daily == null) return list;

        List<String> dates = (List<String>) daily.get("time");
        List<Number> maxTemps = (List<Number>) daily.get("temperature_2m_max");
        List<Number> minTemps = (List<Number>) daily.get("temperature_2m_min");
        List<Number> codes = (List<Number>) daily.get("weather_code");
        List<Number> rainProb = (List<Number>) daily.get("precipitation_probability_max");

        if (dates == null) return list;
        for (int i = 0; i < dates.size(); i++) {
            Map<String, Object> day = new LinkedHashMap<>();
            day.put("date", dates.get(i));
            day.put("maxTemp", maxTemps.get(i).doubleValue());
            day.put("minTemp", minTemps.get(i).doubleValue());
            day.put("condition", mapWeatherCode(codes.get(i).intValue()));
            day.put("rainChance", rainProb != null && i < rainProb.size() && rainProb.get(i) != null
                    ? rainProb.get(i).intValue() : 10);
            list.add(day);
        }
        return list;
    }

    private String mapWeatherCode(int code) {
        if (code == 0) return "Clear Sky";
        if (code <= 3) return "Partly Cloudy";
        if (code == 45 || code == 48) return "Misty / Fog";
        if (code >= 51 && code <= 67) return "Light Rain";
        if (code >= 80 && code <= 82) return "Rain Showers";
        if (code >= 95) return "Thunderstorm";
        return "Pleasant";
    }
}
