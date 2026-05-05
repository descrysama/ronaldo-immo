import { ArrowRight, Shield, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section className="py-20 px-4 bg-blue-600">
      <div className="max-w-3xl mx-auto text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Prêt à connecter votre terrain au digital ?
        </h2>
        <p className="text-blue-200 text-lg mb-10">
          Rejoignez les agences qui génèrent des leads qualifiés 24h/24 avec ImmoScan.
          Installation en moins d'une semaine.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8 h-12 text-base font-semibold">
            Démarrer maintenant
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="border-blue-400 text-white hover:bg-blue-500 hover:text-white px-8 h-12 text-base">
            Voir une démo
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center text-blue-200 text-sm">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Opérationnel en 5 jours
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Sans engagement
          </div>
          <div className="flex items-center gap-2">
            <ArrowRight className="w-4 h-4" />
            Dès 29€/mois
          </div>
        </div>
      </div>
    </section>
  )
}
