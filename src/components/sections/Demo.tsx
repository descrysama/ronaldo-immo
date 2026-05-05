import { useState, useEffect } from "react"
import { useProperties } from "@/hooks/useProperties"
import { PropertyCard } from "@/components/PropertyCard"
import { PropertyDialog } from "@/components/PropertyDialog"
import { Skeleton } from "@/components/ui/skeleton"
import { type Property } from "@/data/fakeData"
import { QrCode, Smartphone, ScanLine } from "lucide-react"

type ScanState = "idle" | "scanning" | "done"

export function Demo() {
  const { data: properties, isLoading } = useProperties()
  const [selected, setSelected] = useState<Property | null>(null)
  const [scanState, setScanState] = useState<ScanState>("idle")

  useEffect(() => {
    if (scanState !== "scanning") return
    const timer = setTimeout(() => {
      setScanState("done")
      if (properties?.[0]) setSelected(properties[0])
    }, 1800)
    return () => clearTimeout(timer)
  }, [scanState, properties])

  function handleScan() {
    if (scanState === "scanning") return
    setScanState("scanning")
  }

  return (
    <section id="demo" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-3">Démo interactive</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ce que voit votre prospect après le scan
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Scannez un QR code ou cliquez sur un bien pour voir l'expérience complète.
          </p>
        </div>

        {/* QR Scanner simulation */}
        <div className="flex flex-col md:flex-row gap-6 mb-8 items-stretch">
          {/* Panneau "à vendre" avec QR code */}
          <div className="md:w-72 shrink-0">
            <div className="bg-gray-900 rounded-2xl p-5 h-full flex flex-col items-center justify-center gap-4 border border-gray-700">
              <div className="bg-white rounded-xl p-1.5 w-fit">
                <div className="bg-gray-900 text-white text-[10px] font-bold text-center px-3 py-1 rounded-t-sm mb-1">
                  À VENDRE
                </div>
                <div className="grid grid-cols-7 grid-rows-7 gap-px w-20 h-20 bg-white p-1">
                  {/* QR code visuel simplifié */}
                  {[
                    1,1,1,1,1,1,1,
                    1,0,0,0,0,0,1,
                    1,0,1,0,1,0,1,
                    1,0,0,1,0,0,1,
                    1,0,1,0,1,0,1,
                    1,0,0,0,0,0,1,
                    1,1,1,1,1,1,1,
                  ].map((v, i) => (
                    <div key={i} className={v ? "bg-gray-900" : "bg-white"} />
                  ))}
                </div>
                <p className="text-gray-500 text-[9px] text-center mt-1">immoscan.fr/p-3a7f</p>
              </div>

              {/* Bouton scan */}
              <button
                onClick={handleScan}
                disabled={scanState === "scanning"}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  scanState === "scanning"
                    ? "bg-blue-400 text-white cursor-not-allowed"
                    : "bg-blue-500 hover:bg-blue-600 text-white active:scale-95"
                }`}
              >
                <Smartphone className="w-4 h-4" />
                {scanState === "scanning" ? "Scan en cours…" : "Simuler un scan"}
              </button>

              {/* Viewfinder animé */}
              {scanState === "scanning" && (
                <div className="relative w-24 h-24 border-2 border-blue-400 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 bg-black/20" />
                  {/* coins */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-blue-400" />
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-blue-400" />
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-blue-400" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-blue-400" />
                  {/* ligne de scan */}
                  <div className="absolute left-0 right-0 h-0.5 bg-blue-400 shadow-[0_0_8px_2px_rgba(96,165,250,0.8)] animate-[scan_1.5s_linear_forwards]" />
                </div>
              )}

              {scanState === "done" && (
                <div className="flex items-center gap-1.5 text-green-400 text-xs font-medium">
                  <ScanLine className="w-3.5 h-3.5" />
                  QR code scanné !
                </div>
              )}

              <p className="text-gray-500 text-xs text-center">
                Simulez ce que vit votre prospect en scannant le panneau
              </p>
            </div>
          </div>

          {/* Grille des biens */}
          <div className="flex-1 bg-gray-50 rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 bg-red-400 rounded-full" />
              <div className="w-3 h-3 bg-yellow-400 rounded-full" />
              <div className="w-3 h-3 bg-green-400 rounded-full" />
              <div className="flex-1 bg-white rounded-md px-4 py-1.5 text-xs text-gray-400 font-mono ml-2 flex items-center gap-2">
                <QrCode className="w-3 h-3" />
                immoscan.fr/bien/p-3a7f2
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-xl overflow-hidden border border-gray-100">
                    <Skeleton className="h-48 w-full" />
                    <div className="p-4 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                      <Skeleton className="h-6 w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {properties!.map((p) => (
                  <PropertyCard key={p.id} property={p} onClick={() => setSelected(p)} />
                ))}
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-gray-400 text-sm">
          Cliquez sur une carte pour voir la page détaillée du bien
        </p>
      </div>

      <PropertyDialog property={selected} onClose={() => { setSelected(null); setScanState("idle") }} />
    </section>
  )
}
