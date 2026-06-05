import { useState } from 'react';
import axios from 'axios';

export const useForecasting = () => {
  const [forecast, setForecast] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const getForecast = async (lat: number, lon: number) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/weather/forecast', { lat, lon });
      setForecast(res.data);
    } finally {
      setLoading(false);
    }
  };

  return { forecast, loading, getForecast };
};
