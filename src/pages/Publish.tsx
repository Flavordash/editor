import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { useEditorStore } from '../stores/editorStore'

export default function Publish() {
  const { restaurantId } = useParams()
  const navigate = useNavigate()
  const { restaurant } = useEditorStore()
  const [copied, setCopied] = useState(false)

  const viewerUrl = `${window.location.origin.replace(':3000', ':3001')}/${restaurantId}`

  const handleCopy = async () => {
    await navigator.clipboard.writeText(viewerUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-brand-almond/10">
      <header className="bg-white border-b border-brand-almond/30 px-8 py-6">
        <button
          onClick={() => navigate(`/edit/${restaurantId}`)}
          className="text-slate-500 hover:text-brand-orange mb-2 text-sm"
        >
          &larr; Back to Editor
        </button>
        <h1 className="text-2xl font-bold text-brand-cosmos">Publish Menu</h1>
        <p className="mt-1 text-slate-500">
          {restaurant?.name || 'New Menu'} - Place the QR code in your restaurant
        </p>
      </header>

      <main className="max-w-2xl mx-auto p-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
          {/* QR Code */}
          <div className="inline-block p-6 bg-white rounded-xl border border-slate-100 shadow-sm">
            <QRCodeSVG
              value={viewerUrl}
              size={200}
              level="H"
              includeMargin
            />
          </div>

          <h2 className="mt-6 text-lg font-semibold text-slate-800">
            Scan the QR code to view the menu
          </h2>

          {/* URL */}
          <div className="mt-4 flex items-center gap-2 bg-slate-50 rounded-lg p-3">
            <input
              type="text"
              readOnly
              value={viewerUrl}
              className="flex-1 bg-transparent text-sm text-slate-600 outline-none"
            />
            <button
              onClick={handleCopy}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                copied
                  ? 'bg-brand-lime/20 text-brand-lime'
                  : 'bg-brand-orange text-white hover:bg-brand-sinopia'
              }`}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
