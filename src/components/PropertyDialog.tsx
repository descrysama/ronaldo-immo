import { useState } from "react"
import { MapPin, Maximize2, BedDouble, QrCode, Phone, CalendarCheck, X, ChevronLeft, ChevronRight, Play } from "lucide-react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { type Property } from "@/data/fakeData"

type Props = {
  property: Property | null
  onClose: () => void
}

const dpeColors: Record<string, string> = {
  A: "bg-green-500",
  B: "bg-lime-500",
  C: "bg-yellow-500",
  D: "bg-orange-500",
  E: "bg-red-500",
}

export function PropertyDialog({ property, onClose }: Props) {
  const [imgIndex, setImgIndex] = useState(0)
  const [contacted, setContacted] = useState(false)

  if (!property) return null

  const prev = () => setImgIndex((i) => (i - 1 + property.images.length) % property.images.length)
  const next = () => setImgIndex((i) => (i + 1) % property.images.length)

  return (
    <Dialog open={!!property} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <div className="relative h-64 overflow-hidden">
            <img
              src={property.images[imgIndex]}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <button onClick={onClose} className="absolute top-3 right-3 bg-black/50 text-white rounded-full p-1.5 hover:bg-black/70">
              <X className="w-4 h-4" />
            </button>

            {property.images.length > 1 && (
              <>
                <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-1.5 hover:bg-black/70">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-1.5 hover:bg-black/70">
                  <ChevronRight className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
                  {property.images.map((_, i) => (
                    <button key={i} onClick={() => setImgIndex(i)} className={`w-2 h-2 rounded-full ${i === imgIndex ? "bg-white" : "bg-white/50"}`} />
                  ))}
                </div>
              </>
            )}

            <div className="absolute top-3 left-3 flex gap-2">
              <Badge className="bg-white text-gray-900 border-0 shadow hover:bg-white">{property.type}</Badge>
              <span className={`${dpeColors[property.dpe]} text-white text-xs font-bold px-2 py-0.5 rounded`}>
                DPE {property.dpe}
              </span>
            </div>

            <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
              <QrCode className="w-3 h-3" />
              {property.scans} scans · {property.leads} contacts
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">{property.title}</h2>
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <MapPin className="w-4 h-4" />
                {property.address}, {property.city}
              </div>
            </div>
            <p className="text-2xl font-bold text-blue-600 whitespace-nowrap">
              {property.price.toLocaleString("fr-FR")} €
            </p>
          </div>

          <div className="flex gap-4 mb-6 text-sm text-gray-600 border-y border-gray-100 py-4">
            <div className="flex items-center gap-1.5">
              <Maximize2 className="w-4 h-4 text-gray-400" />
              <span>{property.surface} m²</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-gray-400" />
              <span>{property.rooms} pièces</span>
            </div>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed mb-4">{property.description}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {property.features.map((f) => (
              <Badge key={f} variant="secondary" className="text-xs">{f}</Badge>
            ))}
          </div>

          {property.virtualTourUrl && (
            <div className="bg-gray-900 rounded-xl p-4 mb-6 flex items-center justify-between">
              <div>
                <p className="text-white font-semibold text-sm">Visite virtuelle disponible</p>
                <p className="text-gray-400 text-xs">Visitez ce bien depuis chez vous</p>
              </div>
              <Button size="sm" className="bg-blue-500 hover:bg-blue-600 gap-1.5">
                <Play className="w-3 h-3 fill-current" />
                Lancer
              </Button>
            </div>
          )}

          {!contacted ? (
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="gap-2"
                onClick={() => setContacted(true)}
              >
                <Phone className="w-4 h-4" />
                Contacter
              </Button>
              <Button
                className="gap-2 bg-blue-600 hover:bg-blue-700"
                onClick={() => setContacted(true)}
              >
                <CalendarCheck className="w-4 h-4" />
                Prendre RDV
              </Button>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
              <p className="text-green-700 font-semibold mb-1">Demande envoyée !</p>
              <p className="text-green-600 text-sm">L'agence vous recontactera dans les 4 heures.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
