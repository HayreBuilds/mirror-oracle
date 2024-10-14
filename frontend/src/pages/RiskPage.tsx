import { useState } from 'react'
import axios from 'axios'
import { AlertTriangle, Loader, MapPin } from 'lucide-react'

const LOCATIONS = [
  { name: 'Miami, FL', lat: 25.76, lon: -80.19 },
  { name: 'Dhaka, Bangladesh', lat: 23.81, lon: 90.41 },
  { name: 'Lagos, Nigeria', lat: 6.52, lon: 3.38 },
  { name: 'Mumbai, India', lat: 19.08, lon: 72.88 },
]

export default function RiskPage() {
  const [location, setLocation] = useState('')
  const [lat, setLat] = useState('')
  const [lon, setLon] = useState('')
  const [question, setQuestion] = useState('')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const assess = async () => {
    if (!location || !lat || !lon) return
    setLoading(true)
    setResult(null)
    try {
      const res = await axios.post('/api/risk/assess', { location, lat: parseFloat(lat), lon: parseFloat(lon), question: question || undefined })
      setResult(res.data)
    } catch (e: any) { alert(e.response?.data?.error ?? e.message) }
    setLoading(false)
  }

  const fillLocation = (loc: typeof LOCATIONS[0]) => {
    setLocation(loc.name)
    setLat(String(loc.lat))
    setLon(String(loc.lon))
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">Climate Risk Assessment</h1>
        <p className="text-gray-400">FourCastNet + Nemotron-Ultra — comprehensive climate risk scoring</p>
      </div>
      <div className="grid grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="card space-y-3">
            <div>
              <label className="label">Location Name</label>
              <input className="input" placeholder="City, Region" value={location} onChange={e => setLocation(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div><label className="label">Latitude</label><input className="input" placeholder="25.76" value={lat} onChange={e => setLat(e.target.value)} /></div>
              <div><label className="label">Longitude</label><input className="input" placeholder="-80.19" value={lon} onChange={e => setLon(e.target.value)} /></div>
            </div>
            <div>
              <label className="label">Question (optional)</label>
              <textarea className="input resize-none h-20 text-sm" placeholder="What are the flood risks for the next decade?" value={question} onChange={e => setQuestion(e.target.value)} />
            </div>
            <div>
              <div className="label">Quick Select</div>
              <div className="grid grid-cols-2 gap-1.5">
                {LOCATIONS.map(loc => (
                  <button key={loc.name} onClick={() => fillLocation(loc)} className="btn-secondary text-xs py-1.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />{loc.name}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn-primary w-full flex items-center justify-center gap-2" onClick={assess} disabled={loading || !location || !lat || !lon}>
              {loading ? <Loader className="w-4 h-4 animate-spin" /> : <AlertTriangle className="w-4 h-4" />}
              Run Risk Assessment
            </button>
          </div>
        </div>
        <div className="col-span-2">
          {loading && (
            <div className="card flex flex-col items-center justify-center py-16">
              <Loader className="w-10 h-10 text-emerald-400 animate-spin mb-4" />
              <div className="text-white font-medium">Running FourCastNet + Nemotron-Ultra...</div>
              <div className="text-gray-400 text-sm mt-1">Analyzing atmospheric data and climate risks</div>
            </div>
          )}
          {result && (
            <div className="card space-y-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <h2 className="text-xl font-bold text-white">Risk Assessment: {result.location}</h2>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">{result.riskAssessment}</div>
              <div className="text-xs text-gray-500">Models: {result.models?.join(' + ')}</div>
            </div>
          )}
          {!loading && !result && (
            <div className="card flex items-center justify-center py-20 text-gray-500">
              Select a location and click Run Risk Assessment
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
