import React, { useState } from 'react';
import './App.css';

function App() {
  const [temperature, setTemperature] = useState('');
  const [scale, setScale] = useState('C');

  // Conversion Functions
  const toCelsius = (temp, fromScale) => {
    if (fromScale === 'F') return ((temp - 32) * 5) / 9;
    if (fromScale === 'K') return temp - 273.15;
    return temp;
  };

  const fromCelsius = (celsius, toScale) => {
    if (toScale === 'F') return (celsius * 9) / 5 + 32;
    if (toScale === 'K') return celsius + 273.15;
    return celsius;
  };

  // Handler for input changes
  const handleTempChange = (value, currentScale) => {
    setTemperature(value);
    setScale(currentScale);
  };

  // Calculate values for all inputs
  const currentTemp = parseFloat(temperature);
  const isInvalid = isNaN(currentTemp);

  const celsius = isInvalid ? '' : toCelsius(currentTemp, scale);
  const fahrenheit = isInvalid ? '' : fromCelsius(celsius, 'F');
  const kelvin = isInvalid ? '' : fromCelsius(celsius, 'K');

  // Helper to format numbers cleanly
  const formatTemp = (val) => (val === '' ? '' : Number(val.toFixed(2)).toString());

  return (
    <div className="converter-container">
      <h2>🌡️ Temperature Converter</h2>
      <p className="subtitle">Enter a value in any field to convert instantly</p>

      <div className="input-group">
        <label>Celsius (°C)</label>
        <input
          type="number"
          placeholder="e.g. 0"
          value={formatTemp(celsius)}
          onChange={(e) => handleTempChange(e.target.value, 'C')}
        />
      </div>

      <div className="input-group">
        <label>Fahrenheit (°F)</label>
        <input
          type="number"
          placeholder="e.g. 32"
          value={formatTemp(fahrenheit)}
          onChange={(e) => handleTempChange(e.target.value, 'F')}
        />
      </div>

      <div className="input-group">
        <label>Kelvin (K)</label>
        <input
          type="number"
          placeholder="e.g. 273.15"
          value={formatTemp(kelvin)}
          onChange={(e) => handleTempChange(e.target.value, 'K')}
        />
      </div>

      {temperature && !isInvalid && (
        <div className="summary">
          <p>
            {formatTemp(celsius)}°C is equal to {formatTemp(fahrenheit)}°F and {formatTemp(kelvin)}K.
          </p>
        </div>
      )}
    </div>
  );
}

export default App;