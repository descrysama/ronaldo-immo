import { QrCode } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 px-4 bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-3">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                <QrCode className="w-4 h-4 text-white" />
              </div>
              ImmoScan
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              La solution QR code intelligente qui connecte vos supports physiques au digital pour générer des leads qualifiés 24h/24.
            </p>
          </div>

          <div>
            <p className="text-white font-semibold mb-3 text-sm">Produit</p>
            <ul className="space-y-2 text-sm">
              {["Solution", "Tarifs", "Démo", "Feuille de route"].map((l) => (
                <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white font-semibold mb-3 text-sm">Contact</p>
            <ul className="space-y-2 text-sm">
              {["hello@immoscan.fr", "06 00 00 00 00", "Lyon, France"].map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2026 ImmoScan. Tous droits réservés.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
