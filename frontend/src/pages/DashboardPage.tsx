import { useState, useEffect } from 'react'
import axios from 'axios'
import { Globe, Loader, CloudLightning, Droplets, Wind, Thermometer } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const LOCATIONS = [
  { name: 'Miami, FL', lat: 25.7617, lon: -80.1918 },
  { name: 'Phoenix, AZ', lat: 33.4484, lon: -112.0740 },
  { name: 'New Orleans, LA', lat: 29.9511, lon: -90.0715 },
  { name: 'Los Angeles, CA', lat: 34.0522, lon: -118.2437 },
]

export default function DashboardPage() {
  const [location, setLocation] = useState(LOCATIONS[0])
  const [forecast, setForecast] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const loadForecast = async (loc: typeof LOCATIONS[0]) => {
    setLocation(loc)
    setLoading(true)
    try {
      const res = await axios.post('/api/climate/forecast', { lat: loc.lat, lon: loc.lon, location: loc.name, forecastDays: 14 })
      setForecast(res.data.forecast)
    } catch (e: any) { console.error(e) }
    setLoading(false)
  }

  useEffect(() => { loadForecast(LOCATIONS[0]) }, [])

  const chartData = forecast?.temperature_celsius?.map((t: number, i: number) => ({
    day: `Day ${i + 1}`,
    temperature: parseFloat(t.toFixed(1)),
    precipitation: parseFloat((forecast.precipitation_mm?.[i] ?? 0).toFixed(1)),
    wind: parseFloat((forecast.wind_speed_ms?.[i] ?? 0).toFixed(1)),
  })) ?? []

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Climate Dashboard</h1>
          <p className="text-gray-400">FourCastNet atmospheric dynamics — 14-day forecast</p>
        </div>
        <div className="flex gap-2">
          {LOCATIONS.map(loc => (
            <button key={loc.name} onClick={() => loadForecast(loc)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${location.name === loc.name ? 'bg-emerald-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}>
              {loc.name}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="card flex items-center justify-center py-20">
          <Loader className="w-8 h-8 text-emerald-400 animate-spin mr-3" />
          <span className="text-gray-400">Running FourCastNet atmospheric simulation...</span>
        </div>
      )}

      {!loading && forecast && (
        <>
          {/* Summary cards */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'Avg Temperature', value: `${(forecast.temperature_celsius?.reduce((a: number, b: number) => a + b, 0) / (forecast.temperature_celsius?.length || 1)).toFixed(1)}°C`, icon: Thermometer, color: 'text-orange-400' },
              { label: 'Max Wind', value: `${Math.max(...(forecast.wind_speed_ms ?? [0])).toFixed(1)} m/s`, icon: Wind, color: 'text-blue-400' },
              { label: 'Total Precip', value: `${(forecast.precipitation_mm?.reduce((a: number, b: number) => a + b, 0) ?? 0).toFixed(1)} mm`, icon: Droplets, color: 'text-cyan-400' },
              { label: 'Model', value: 'FourCastNet', icon: CloudLightning, color: 'text-emerald-400' },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="card">
                <Icon className={`w-5 h-5 ${color} mb-2`} />
                <div className="text-2xl font-bold text-white">{value}</div>
                <div className="text-sm text-gray-400">{label}</div>
              </div>
            ))}
          </div>

          {/* Temperature Chart */}
          <div className="card">
            <h3 className="font-semibold text-white mb-4">14-Day Forecast — {location.name}</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="day" tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                <YAxis tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', color: '#F9FAFB' }} />
                <Legend />
                <Line type="monotone" dataKey="temperature" name="Temp (°C)" stroke="#F97316" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="wind" name="Wind (m/s)" stroke="#60A5FA" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="precipitation" name="Precip (mm)" stroke="#34D399" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {forecast.simulated && (
            <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-3 text-xs text-yellow-400">
              ⚠ Simulated data shown. Connect NVIDIA FourCastNet credentials for real atmospheric predictions.
            </div>
          )}
        </>
      )}
    </div>
  )
}
