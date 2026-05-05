import { MapPin, Maximize2, BedDouble, QrCode } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { type Property } from "@/data/fakeData"

type Props = {
  property: Property
  onClick: () => void
}

const dpeColors: Record<string, string> = {
  A: "bg-green-500",
  B: "bg-lime-500",
  C: "bg-yellow-500",
  D: "bg-orange-500",
  E: "bg-red-500",
}

export function PropertyCard({ property, onClick }: Props) {
  return (
    <div
      className="bg-white rounded-xl overflow-hidden border border-gray-100 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all group"
      onClick={onClick}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 left-2 flex gap-1">
          <Badge className="bg-white text-gray-900 text-xs border-0 shadow-sm hover:bg-white">
            {property.type}
          </Badge>
          <span className={`${dpeColors[property.dpe]} text-white text-xs font-bold px-1.5 py-0.5 rounded`}>
            {property.dpe}
          </span>
        </div>
        <div className="absolute top-2 right-2 bg-black/60 text-white text-xs rounded px-2 py-1 flex items-center gap-1">
          <QrCode className="w-3 h-3" />
          {property.scans} scans
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-sm leading-tight mb-1 line-clamp-2">{property.title}</h3>
        <div className="flex items-center gap-1 text-gray-400 text-xs mb-3">
          <MapPin className="w-3 h-3" />
          {property.city}
        </div>

        <div className="flex gap-3 text-xs text-gray-600 mb-3">
          <span className="flex items-center gap-1">
            <Maximize2 className="w-3 h-3" /> {property.surface}m²
          </span>
          <span className="flex items-center gap-1">
            <BedDouble className="w-3 h-3" /> {property.rooms} pièces
          </span>
        </div>

        <p className="text-blue-600 font-bold text-lg">
          {property.price.toLocaleString("fr-FR")} €
        </p>
      </div>
    </div>
  )
}
