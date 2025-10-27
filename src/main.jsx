import { useState, useEffect } from 'react';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

export default function WeatherDashboard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('London');
  const [favorites, setFavorites] = useState(['London', 'New York', 'Tokyo']);
  const [status, setstatus]=useState('success')

  
  // Mock weather data (simulating API response)
  const mockWeatherData = {
    'London': { temp: 15, condition: 'Cloudy', humidity: 65, windSpeed: 12 },
    'New York': { temp: 22, condition: 'Sunny', humidity: 45, windSpeed: 8 },
    'Tokyo': { temp: 18, condition: 'Rainy', humidity: 78, windSpeed: 15 },
    'Paris': { temp: 19, condition: 'Partly Cloudy', humidity: 55, windSpeed: 10 },
    'Sydney': { temp: 25, condition: 'Sunny', humidity: 40, windSpeed: 18 }
  };

  // Simulate API call
  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);
    setstatus('submitting');
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const data = mockWeatherData[cityName];
      if (!data) {
        throw new Error('City not found');
        setstatus('success');
      }
      
      setWeather({
        city: cityName,
        ...data,
        timestamp: new Date().toLocaleTimeString()
      });
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setstatus('success')
    }
  };

  // Load initial weather data
  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
      setCity("")
    }
  };

  const addToFavorites = () => {
    if (weather && !favorites.includes(weather.city)) {
      setFavorites([...favorites, weather.city]);
    }
  };

  const removeFavorite = (cityToRemove) => {
    setFavorites(favorites.filter(fav => fav !== cityToRemove));
  };

  // Styles
  const containerStyle = {
    maxWidth: '800px',
    margin: '20px auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f0f9ff',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
  };

  const headerStyle = {
    textAlign: 'center',
    color: '#0369a1',
    marginBottom: '30px',
    fontSize: '28px',
    fontWeight: 'bold'
  };

  const searchFormStyle = {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    justifyContent: 'center'
  };

  const inputStyle = {
    padding: '12px',
    fontSize: '16px',
    border: '2px solid #e0e7ff',
    borderRadius: '8px',
    width: '250px',
    outline: 'none'
  };

  const buttonStyle = {
    padding: '12px 20px',
    fontSize: '16px',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold'
  };

  const weatherCardStyle = {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '20px',
    textAlign: 'center'
  };

  const favoritesStyle = {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  };

  const errorStyle = {
    backgroundColor: '#fee2e2',
    color: '#dc2626',
    padding: '15px',
    borderRadius: '8px',
    textAlign: 'center',
    marginBottom: '20px'
  };

  const loadingStyle = {
    textAlign: 'center',
    fontSize: '18px',
    color: '#6b7280',
    padding: '30px'
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>🌤️ Weather Dashboard</h1>
      
      {/* Search Form */}
      <div style={searchFormStyle}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name..."
          style={inputStyle}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch(e)}
         disabled={status==='submitting'}
        />
        <button onClick={handleSearch} style={buttonStyle} disabled={loading}>
         {loading ? 'Searching...' : 'Get Weather'} 
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div style={errorStyle}>
          ❌ Error: {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div style={loadingStyle}>
          🔄 Loading weather data...
        </div>
      )}

      {/* Weather Display */}
      {weather && !loading && (
        <div style={weatherCardStyle}>
          <h2 style={{color: '#1e40af', marginBottom: '15px'}}>
            📍 {weather.city}
          </h2>
          <div style={{fontSize: '48px', margin: '20px 0', color: '#0369a1'}}>
            {weather.temp}°C
          </div>
          <div style={{fontSize: '20px', color: '#6b7280', marginBottom: '20px'}}>
            {weather.condition}
          </div>
          
          <div style={{display: 'flex', justifyContent: 'space-around', marginBottom: '20px'}}>
            <div>
              <div style={{fontSize: '14px', color: '#6b7280'}}>Humidity</div>
              <div style={{fontSize: '18px', fontWeight: 'bold'}}>{weather.humidity}%</div>
            </div>
            <div>
              <div style={{fontSize: '14px', color: '#6b7280'}}>Wind Speed</div>
              <div style={{fontSize: '18px', fontWeight: 'bold'}}>{weather.windSpeed} km/h</div>
            </div>
          </div>
          
          <div style={{fontSize: '12px', color: '#9ca3af'}}>
            Last updated: {weather.timestamp}
          </div>
          
          <button 
            onClick={addToFavorites}
            style={{...buttonStyle, backgroundColor: '#10b981', marginTop: '15px'}}
          >
            ⭐ Add to Favorites
          </button>
        </div>
      )}

      {/* Favorites Section */}
      <div style={favoritesStyle}>
        <h3 style={{color: '#1e40af', marginBottom: '15px'}}>⭐ Favorite Cities</h3>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '10px'}}>
          {favorites.map(favCity => (
            <div key={favCity} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#e0e7ff',
              padding: '8px 12px',
              borderRadius: '20px',
              fontSize: '14px'
            }}>
              <span 
                onClick={() => {setCity(favCity); fetchWeather(favCity);}}
                style={{cursor: 'pointer', color: '#3b82f6', fontWeight: 'bold'}}
              >
                {favCity}
              </span>
              <button
                onClick={() => removeFavorite(favCity)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#ef4444',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
 < WeatherDashboard />
  </StrictMode>,
)
