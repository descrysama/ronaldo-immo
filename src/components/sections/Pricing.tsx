import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const plans = [
  {
    name: "Starter",
    price: 29,
    points: 1,
    features: [
      "1 emplacement QR code",
      "Page bien personnalisée",
      "Formulaire de contact",
      "Tableau de bord basique",
      "Support par email",
    ],
    popular: false,
    cta: "Commencer",
  },
  {
    name: "Essentiel",
    price: 39,
    points: 2,
    features: [
      "2 emplacements QR code",
      "Pages biens personnalisées",
      "Formulaires intelligents",
      "Tableau de bord complet",
      "Statistiques de scans",
      "Support prioritaire",
    ],
    popular: true,
    cta: "Choisir Essentiel",
  },
  {
    name: "Premium",
    price: 49,
    points: 3,
    features: [
      "3 emplacements QR code",
      "Visite virtuelle intégrée",
      "Qualification automatique",
      "Tableau de bord avancé",
      "Analytics détaillées",
      "Onboarding personnalisé",
      "Support téléphonique",
    ],
    popular: false,
    cta: "Tout activer",
  },
]

export function Pricing() {
  return (
    <section id="tarifs" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-3">Tarifs</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple, clair, accessible
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Démarrez avec un seul emplacement et évoluez selon vos besoins. Sans engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 flex flex-col relative ${
                plan.popular
                  ? "bg-blue-600 text-white shadow-xl shadow-blue-200 scale-105"
                  : "bg-white border border-gray-200"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-400 text-white border-0 hover:bg-orange-400 px-4">
                  Populaire
                </Badge>
              )}

              <div className="mb-6">
                <h3 className={`font-bold text-lg mb-1 ${plan.popular ? "text-white" : "text-gray-900"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-4 ${plan.popular ? "text-blue-200" : "text-gray-500"}`}>
                  {plan.points} emplacement{plan.points > 1 ? "s" : ""} QR code
                </p>
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl font-bold ${plan.popular ? "text-white" : "text-gray-900"}`}>
                    {plan.price}€
                  </span>
                  <span className={`text-sm ${plan.popular ? "text-blue-200" : "text-gray-500"}`}>/mois</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className={`w-4 h-4 shrink-0 ${plan.popular ? "text-blue-200" : "text-blue-500"}`} />
                    <span className={plan.popular ? "text-blue-100" : "text-gray-700"}>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={
                  plan.popular
                    ? "bg-white text-blue-600 hover:bg-blue-50 w-full"
                    : "bg-blue-600 hover:bg-blue-700 text-white w-full"
                }
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-400 text-sm mt-8">
          Pas de frais d'installation · Sans engagement · Résiliable à tout moment
        </p>
      </div>
    </section>
  )
}
