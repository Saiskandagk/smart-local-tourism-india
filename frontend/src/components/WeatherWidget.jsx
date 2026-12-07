import { useEffect, useState } from 'react';
import { CloudSun, Droplets, Wind, Thermometer, Calendar } from 'lucide-react';
import { fetchWeather } from '../api/services';

export default function WeatherWidget({ lat = 12.3052, lon = 76.6552, location = 'Mysuru, Karnataka' }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchWeather(lat, lon, location)
      .then((data) => {
        if (active) {
          setWeather(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [lat, lon, location]);

  if (loading) {
    return (
      <div className="info-panel">
        <p style={{ color: 'var(--text-muted)' }}>Fetching live weather for {location}...</p>
      </div>
    );
  }

  if (!weather) return null;

  return (
    <div
      className="info-panel"
      style={{
        background: 'linear-gradient(135deg, #0c4a6e 0%, #0f766e 100%)',
        color: '#ffffff',
        border: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.74rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              background: 'rgba(255,255,255,0.16)',
              padding: '4px 10px',
              borderRadius: 999,
              marginBottom: 6,
            }}
          >
            {weather.provider}
          </span>
          <h3 style={{ color: '#fff', fontSize: '1.3rem' }}>{weather.location}</h3>
          <p style={{ opacity: 0.88, fontSize: '0.9rem' }}>{weather.condition}</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <CloudSun size={42} color="#fde68a" />
          <div style={{ fontSize: '2.4rem', fontWeight: 800, lineHeight: 1 }}>
            {Math.round(weather.temperature)}°C
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(92px, 1fr))',
          gap: 10,
          marginBottom: weather.forecast?.length ? 18 : 0,
        }}
      >
        <div style={{ background: 'rgba(255,255,255,0.12)', padding: 12, borderRadius: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', opacity: 0.85 }}>
            <Thermometer size={14} /> Feels Like
          </div>
          <strong style={{ fontSize: '1.05rem' }}>{Math.round(weather.feelsLike)}°C</strong>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.12)', padding: 12, borderRadius: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', opacity: 0.85 }}>
            <Droplets size={14} /> Humidity
          </div>
          <strong style={{ fontSize: '1.05rem' }}>{weather.humidity}%</strong>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.12)', padding: 12, borderRadius: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', opacity: 0.85 }}>
            <Wind size={14} /> Wind
          </div>
          <strong style={{ fontSize: '1.05rem' }}>{Math.round(weather.windSpeed)} km/h</strong>
        </div>
      </div>

      {weather.forecast?.length > 0 && (
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.82rem',
              fontWeight: 700,
              marginBottom: 10,
              opacity: 0.9,
            }}
          >
            <Calendar size={14} /> 5-Day Forecast
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))',
              gap: 8,
            }}
          >
            {weather.forecast.map((day) => (
              <div
                key={day.date}
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  padding: '10px 8px',
                  borderRadius: 10,
                  textAlign: 'center',
                  fontSize: '0.8rem',
                }}
              >
                <div style={{ fontWeight: 700 }}>
                  {new Date(day.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' })}
                </div>
                <div style={{ opacity: 0.85, fontSize: '0.74rem', margin: '3px 0' }}>
                  {day.condition}
                </div>
                <div style={{ fontWeight: 700 }}>
                  {Math.round(day.maxTemp)}° / {Math.round(day.minTemp)}°
                </div>
                <div style={{ fontSize: '0.7rem', color: '#bae6fd' }}>
                  Rain {day.rainChance}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
