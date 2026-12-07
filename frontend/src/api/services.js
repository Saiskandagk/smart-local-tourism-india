import api from './client';
import {
  INDIAN_STATES,
  INDIAN_UNION_TERRITORIES,
  INDIA_DESTINATIONS,
  INDIA_HOMESTAYS,
  INDIA_GUIDES,
  INDIA_PACKAGES,
  INDIA_RESTAURANTS,
  INDIA_GALLERY,
  INDIA_REVIEWS,
  INDIA_BOOKINGS,
} from '../data/indiaSeed';

const STORAGE_KEYS = {
  states: 'slt_in_states',
  'union-territories': 'slt_in_uts',
  destinations: 'slt_in_destinations',
  homestays: 'slt_in_homestays',
  guides: 'slt_in_guides',
  packages: 'slt_in_packages',
  restaurants: 'slt_in_restaurants',
  gallery: 'slt_in_gallery',
  reviews: 'slt_in_reviews',
  bookings: 'slt_in_bookings',
  favorites: 'slt_in_favorites',
};

function readLocal(key, seed) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  localStorage.setItem(key, JSON.stringify(seed));
  return seed;
}

function writeLocal(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export const backendStatus = {
  connected: false,
};

function isNetworkFailure(err) {
  return !err.response || err.code === 'ERR_NETWORK' || err.response?.status >= 502;
}

// --- States & Union Territories ---
export async function fetchStates(region) {
  try {
    const { data } = await api.get('/states', { params: region ? { region } : {} });
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    let list = readLocal(STORAGE_KEYS.states, INDIAN_STATES);
    if (region && region !== 'All') {
      list = list.filter((s) => s.region.toLowerCase() === region.toLowerCase());
    }
    return list;
  }
}

export async function fetchUnionTerritories() {
  try {
    const { data } = await api.get('/union-territories');
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    return readLocal(STORAGE_KEYS['union-territories'], INDIAN_UNION_TERRITORIES);
  }
}

// --- Destinations ---
export async function fetchDestinations(params = {}) {
  try {
    const { data } = await api.get('/destinations', { params });
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    backendStatus.connected = false;
    let list = readLocal(STORAGE_KEYS.destinations, INDIA_DESTINATIONS);
    if (params.q) {
      const q = params.q.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.city.toLowerCase().includes(q) ||
          d.stateName.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.shortDescription.toLowerCase().includes(q)
      );
    }
    if (params.state && params.state !== 'All') {
      list = list.filter((d) => d.stateName.toLowerCase() === params.state.toLowerCase());
    }
    if (params.region && params.region !== 'All') {
      list = list.filter((d) => d.region.toLowerCase() === params.region.toLowerCase());
    }
    if (params.category && params.category !== 'All') {
      list = list.filter((d) => d.category.toLowerCase() === params.category.toLowerCase());
    }
    if (params.popular) {
      list = list.filter((d) => d.isPopular);
    }
    return list;
  }
}

export async function fetchDestinationById(id) {
  try {
    const { data } = await api.get(`/destinations/${id}`);
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const list = readLocal(STORAGE_KEYS.destinations, INDIA_DESTINATIONS);
    return list.find((d) => String(d.id) === String(id)) || null;
  }
}

// --- Homestays ---
export async function fetchHomestays(params = {}) {
  try {
    const { data } = await api.get('/homestays', { params });
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    let list = readLocal(STORAGE_KEYS.homestays, INDIA_HOMESTAYS);
    if (params.destinationId) {
      list = list.filter((h) => String(h.destinationId) === String(params.destinationId));
    }
    if (params.q) {
      const q = params.q.toLowerCase();
      list = list.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          h.location.toLowerCase().includes(q) ||
          h.stateName.toLowerCase().includes(q)
      );
    }
    return list;
  }
}

// --- Tour Guides ---
export async function fetchGuides(params = {}) {
  try {
    const { data } = await api.get('/guides', { params });
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    let list = readLocal(STORAGE_KEYS.guides, INDIA_GUIDES);
    if (params.destinationId) {
      list = list.filter((g) => String(g.destinationId) === String(params.destinationId));
    }
    if (params.language && params.language !== 'All') {
      list = list.filter((g) => g.languages.toLowerCase().includes(params.language.toLowerCase()));
    }
    return list;
  }
}

// --- Travel Packages ---
export async function fetchPackages(params = {}) {
  try {
    const { data } = await api.get('/packages', { params });
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    let list = readLocal(STORAGE_KEYS.packages, INDIA_PACKAGES);
    if (params.destinationId) {
      list = list.filter((p) => String(p.destinationId) === String(params.destinationId));
    }
    return list;
  }
}

// --- Local Food / Restaurants ---
export async function fetchRestaurants(params = {}) {
  try {
    const { data } = await api.get('/restaurants', { params });
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    let list = readLocal(STORAGE_KEYS.restaurants, INDIA_RESTAURANTS);
    if (params.destinationId) {
      list = list.filter((r) => String(r.destinationId) === String(params.destinationId));
    }
    if (params.vegOnly) {
      list = list.filter((r) => r.vegOnly);
    }
    return list;
  }
}

// --- Photo Gallery ---
export async function fetchGallery({ category = 'All', state = 'All' } = {}) {
  try {
    const { data } = await api.get('/gallery', {
      params: {
        category: category !== 'All' ? category : undefined,
        state: state !== 'All' ? state : undefined,
      },
    });
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    let list = readLocal(STORAGE_KEYS.gallery, INDIA_GALLERY);
    if (category && category !== 'All') {
      list = list.filter((g) => g.category.toLowerCase() === category.toLowerCase());
    }
    if (state && state !== 'All') {
      list = list.filter((g) => g.stateName.toLowerCase() === state.toLowerCase());
    }
    return list;
  }
}

// --- Reviews (Supports Latest & Highest Rated filters + Photo Upload) ---
export async function fetchReviews(destinationId, sort = 'latest') {
  try {
    const { data } = await api.get('/reviews', {
      params: { destinationId: destinationId || undefined, sort },
    });
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    let list = readLocal(STORAGE_KEYS.reviews, INDIA_REVIEWS);
    if (destinationId) {
      list = list.filter((r) => String(r.destinationId) === String(destinationId));
    }
    if (sort === 'highest') {
      return [...list].sort((a, b) => b.rating - a.rating || new Date(b.createdAt) - new Date(a.createdAt));
    }
    return [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
}

export async function fetchMyReviews(userId) {
  try {
    const { data } = await api.get('/reviews/my');
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const list = readLocal(STORAGE_KEYS.reviews, INDIA_REVIEWS);
    return list.filter((r) => String(r.userId) === String(userId));
  }
}

export async function createReview(payload, currentUser) {
  try {
    const { data } = await api.post('/reviews', payload);
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const reviews = readLocal(STORAGE_KEYS.reviews, INDIA_REVIEWS);
    const newReview = {
      id: Date.now(),
      userId: currentUser.id,
      destinationId: Number(payload.destinationId),
      reviewerName: currentUser.fullName,
      rating: Number(payload.rating),
      title: payload.title || 'Traveler Experience',
      comment: payload.comment,
      photoUrl: payload.photoUrl || '',
      visitDate: payload.visitDate || new Date().toISOString().slice(0, 10),
      createdAt: new Date().toISOString(),
    };
    const updated = [newReview, ...reviews];
    writeLocal(STORAGE_KEYS.reviews, updated);

    const dests = readLocal(STORAGE_KEYS.destinations, INDIA_DESTINATIONS);
    const destReviews = updated.filter((r) => r.destinationId === Number(payload.destinationId));
    const avg = destReviews.reduce((s, r) => s + r.rating, 0) / destReviews.length;
    writeLocal(
      STORAGE_KEYS.destinations,
      dests.map((d) =>
        d.id === Number(payload.destinationId)
          ? { ...d, averageRating: Math.round(avg * 10) / 10, reviewCount: destReviews.length }
          : d
      )
    );
    return newReview;
  }
}

// --- Saved Favourite Destinations ---
export async function fetchFavorites(userId) {
  if (!userId) return [];
  try {
    const { data } = await api.get('/favorites');
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const map = readLocal(STORAGE_KEYS.favorites, {});
    return map[userId] || [];
  }
}

export async function toggleFavorite(destinationId, isCurrentlyFav, userId) {
  try {
    if (isCurrentlyFav) {
      await api.delete(`/favorites/${destinationId}`);
      return false;
    } else {
      await api.post(`/favorites/${destinationId}`);
      return true;
    }
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const map = readLocal(STORAGE_KEYS.favorites, {});
    const current = map[userId] || [];
    const next = isCurrentlyFav
      ? current.filter((id) => id !== destinationId)
      : [...new Set([...current, destinationId])];
    map[userId] = next;
    writeLocal(STORAGE_KEYS.favorites, map);
    return !isCurrentlyFav;
  }
}

// --- Bookings ---
export async function createBooking(payload, currentUser) {
  try {
    const { data } = await api.post('/bookings', payload);
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const bookings = readLocal(STORAGE_KEYS.bookings, INDIA_BOOKINGS);
    const newBooking = {
      id: Date.now(),
      bookingCode: `SLT-IN-2026-${String(Math.floor(1000 + Math.random() * 9000))}`,
      userId: currentUser?.id || 1,
      ...payload,
      status: 'CONFIRMED',
      createdAt: new Date().toISOString(),
    };
    writeLocal(STORAGE_KEYS.bookings, [newBooking, ...bookings]);
    return newBooking;
  }
}

export async function fetchMyBookings(userId) {
  try {
    const { data } = await api.get('/bookings/my');
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const bookings = readLocal(STORAGE_KEYS.bookings, INDIA_BOOKINGS);
    return bookings.filter((b) => String(b.userId) === String(userId));
  }
}

export async function cancelBooking(id) {
  try {
    const { data } = await api.patch(`/bookings/${id}/cancel`);
    backendStatus.connected = true;
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const bookings = readLocal(STORAGE_KEYS.bookings, INDIA_BOOKINGS);
    const updated = bookings.map((b) => (b.id === id ? { ...b, status: 'CANCELLED' } : b));
    writeLocal(STORAGE_KEYS.bookings, updated);
    return updated.find((b) => b.id === id);
  }
}

// --- Weather API (Spring Boot -> OpenWeatherMap / Open-Meteo Live) ---
function mapWmoCode(code) {
  if (code === 0) return 'Clear Sky';
  if (code <= 3) return 'Partly Cloudy';
  if (code === 45 || code === 48) return 'Misty / Fog';
  if (code >= 51 && code <= 67) return 'Light Rain';
  if (code >= 80 && code <= 82) return 'Rain Showers';
  if (code >= 95) return 'Thunderstorm';
  return 'Pleasant';
}

export async function fetchWeather(lat, lon, location) {
  try {
    const { data } = await api.get('/weather', { params: { lat, lon, location } });
    backendStatus.connected = true;
    return data;
  } catch {
    const owmKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
    if (owmKey) {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${owmKey}`
        );
        if (res.ok) {
          const owm = await res.json();
          return {
            location, latitude: lat, longitude: lon,
            provider: 'OpenWeatherMap Live',
            temperature: owm.main.temp,
            feelsLike: owm.main.feels_like,
            humidity: owm.main.humidity,
            windSpeed: Math.round((owm.wind?.speed || 3) * 3.6 * 10) / 10,
            condition: owm.weather?.[0]?.main || 'Clear',
            forecast: [],
          };
        }
      } catch {
        // continue to Open-Meteo
      }
    }

    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKolkata&forecast_days=5`
      );
      if (res.ok) {
        const om = await res.json();
        const daily = om.daily || {};
        const forecast = (daily.time || []).map((date, i) => ({
          date,
          maxTemp: daily.temperature_2m_max?.[i],
          minTemp: daily.temperature_2m_min?.[i],
          condition: mapWmoCode(daily.weather_code?.[i] ?? 1),
          rainChance: daily.precipitation_probability_max?.[i] ?? 10,
        }));
        return {
          location, latitude: lat, longitude: lon,
          provider: 'Open-Meteo Live',
          temperature: om.current?.temperature_2m ?? 25,
          feelsLike: om.current?.apparent_temperature ?? 25,
          humidity: om.current?.relative_humidity_2m ?? 65,
          windSpeed: om.current?.wind_speed_10m ?? 10,
          condition: mapWmoCode(om.current?.weather_code ?? 1),
          forecast,
        };
      }
    } catch {
      // offline fallback
    }

    return {
      location, latitude: lat, longitude: lon,
      provider: 'Climate Estimate',
      temperature: 25.0, feelsLike: 25.5, humidity: 64, windSpeed: 10.8,
      condition: 'Partly Cloudy', forecast: [],
    };
  }
}

// --- Admin Management APIs ---
export async function fetchAdminAllBookings() {
  try {
    const { data } = await api.get('/admin/bookings');
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    return readLocal(STORAGE_KEYS.bookings, INDIA_BOOKINGS);
  }
}

export async function updateAdminBookingStatus(id, status) {
  try {
    const { data } = await api.patch(`/admin/bookings/${id}/status`, { status });
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const list = readLocal(STORAGE_KEYS.bookings, INDIA_BOOKINGS);
    const updated = list.map((b) => (b.id === id ? { ...b, status } : b));
    writeLocal(STORAGE_KEYS.bookings, updated);
    return updated.find((b) => b.id === id);
  }
}

const SEED_MAP = {
  states: INDIAN_STATES,
  'union-territories': INDIAN_UNION_TERRITORIES,
  destinations: INDIA_DESTINATIONS,
  homestays: INDIA_HOMESTAYS,
  guides: INDIA_GUIDES,
  packages: INDIA_PACKAGES,
  restaurants: INDIA_RESTAURANTS,
  gallery: INDIA_GALLERY,
  reviews: INDIA_REVIEWS,
};

export async function adminCreateItem(resource, payload) {
  try {
    const { data } = await api.post(`/admin/${resource}`, payload);
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const key = STORAGE_KEYS[resource];
    const list = readLocal(key, SEED_MAP[resource] || []);
    const item = { id: Date.now(), ...payload };
    writeLocal(key, [item, ...list]);
    return item;
  }
}

export async function adminUpdateItem(resource, id, payload) {
  try {
    const { data } = await api.put(`/admin/${resource}/${id}`, payload);
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const key = STORAGE_KEYS[resource];
    const list = readLocal(key, SEED_MAP[resource] || []);
    const updated = list.map((item) => (item.id === id ? { ...item, ...payload, id } : item));
    writeLocal(key, updated);
    return updated.find((item) => item.id === id);
  }
}

export async function adminDeleteItem(resource, id) {
  try {
    await api.delete(`/admin/${resource}/${id}`);
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const key = STORAGE_KEYS[resource];
    const list = readLocal(key, SEED_MAP[resource] || []);
    writeLocal(
      key,
      list.filter((item) => item.id !== id)
    );
  }
}

export async function fetchAdminUsers() {
  try {
    const { data } = await api.get('/admin/users');
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    const localUsers = JSON.parse(localStorage.getItem('slt_local_users') || '[]');
    return [
      { id: 1, fullName: 'Aarav Sharma', email: 'aarav@india.in', phone: '+91 98450 11223', city: 'Bengaluru', role: 'USER', active: true },
      { id: 2, fullName: 'Portal Admin', email: 'admin@smartlocal.in', phone: '+91 11 2345 6789', city: 'New Delhi', role: 'ADMIN', active: true },
      ...localUsers.map((u) => ({ ...u, active: u.active !== false })),
    ];
  }
}

export async function toggleAdminUser(id) {
  try {
    const { data } = await api.patch(`/admin/users/${id}/toggle`);
    return data;
  } catch (err) {
    if (!isNetworkFailure(err)) throw err;
    return { id, active: true };
  }
}
