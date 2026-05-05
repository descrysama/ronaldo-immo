import { ArrowRight, QrCode, Smartphone, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-blue-50/60 to-white">
      <div className="max-w-6xl mx-auto text-center">
        <Badge className="mb-6 bg-blue-100 text-blue-700 hover:bg-blue-100 border-0 px-4 py-1.5 text-sm font-medium">
          Solution digitale pour agences immobilières
        </Badge>

        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
          Transformez vos supports <br />
          <span className="text-blue-600">physiques en machines</span> <br />
          à leads
        </h1>

        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          ImmoScan connecte vos panneaux, vitrines et flyers au digital via des QR codes intelligents.
          Captez des prospects qualifiés 24h/24, même quand votre agence est fermée.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 text-base h-12">
            Démarrer gratuitement
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="px-8 text-base h-12" asChild>
            <a href="#demo">Voir la démo</a>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { icon: QrCode, label: "QR codes intelligents", desc: "Placés sur vos supports existants" },
            { icon: Smartphone, label: "Expérience mobile", desc: "Fluide et intuitive pour vos prospects" },
            { icon: TrendingUp, label: "+23% de leads/mois", desc: "En moyenne chez nos clients" },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-left">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{label}</p>
                <p className="text-gray-500 text-xs">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
