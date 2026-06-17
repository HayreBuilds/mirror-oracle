import { useState, useRef } from 'react'
import axios from 'axios'
import { Upload, MapPin, Loader } from 'lucide-react'

const ANALYSIS_TYPES = [
  'flood extent and water level changes',
  'deforestation and vegetation loss',
  'wildfire burn area and progression',
  'urban development and heat island effects',
  'agricultural stress and crop health',
  'glacier retreat and ice coverage changes',
  'coastal erosion and sea level indicators',
]

export default function SatellitePage() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [analysisType, setAnalysisType] = useState(ANALYSIS_TYPES[0])
  const [result, setResult] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (f: File) => {
    setFile(f)
    const reader = new FileReader()
    reader.onload = e => setPreview(e.target?.result as string)
    reader.readAsDataURL(f)
  }

  const analyze = async () => {
    if (!file) return
    setLoading(true)
    const fd = new FormData()
    fd.append('image', file)
    fd.append('analysisType', analysisType)
    try {
      const res = await axios.post('/api/satellite/analyze', fd)
      setResult(res.data.analysis)
    } catch (e: any) { alert(e.response?.data?.error ?? e.message) }
    setLoading(false)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">Satellite Image Analysis</h1>
        <p className="text-gray-400">LLaMA-3.2-90B Vision — analyze satellite imagery for environmental changes</p>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="card border-2 border-dashed border-gray-700 hover:border-emerald-500 cursor-pointer min-h-56 flex items-center justify-center transition-colors"
            onClick={() => inputRef.current?.click()}
            onDrop={e => { e.preventDefault(); e.dataTransfer.files[0] && handleFile(e.dataTransfer.files[0]) }}
            onDragOver={e => e.preventDefault()}>
            {preview ? <img src={preview} alt="satellite" className="max-h-56 rounded-lg object-contain" /> : (
              <div className="text-center">
                <MapPin className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <div className="text-gray-400">Drop satellite image</div>
                <div className="text-xs text-gray-600 mt-1">PNG, JPG — aerial or satellite imagery</div>
              </div>
            )}
          </div>
          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
          <div>
            <label className="label">Analysis Type</label>
            <select className="input" value={analysisType} onChange={e => setAnalysisType(e.target.value)}>
              {ANALYSIS_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <button className="btn-primary w-full flex items-center justify-center gap-2" onClick={analyze} disabled={loading || !file}>
            {loading ? <Loader className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            Analyze Satellite Image
          </button>
        </div>
        <div className="card">
          <h3 className="font-semibold text-white mb-4">Analysis Results</h3>
          {loading && <div className="flex items-center gap-3 text-gray-400"><Loader className="w-5 h-5 animate-spin text-emerald-400" /><span>LLaMA-3.2-90B Vision processing...</span></div>}
          {result && <div className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>}
          {!loading && !result && <p className="text-gray-500 text-sm">Upload a satellite image to begin analysis</p>}
        </div>
      </div>
    </div>
  )
}
