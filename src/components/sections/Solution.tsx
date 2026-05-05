import { Home, Building2, Newspaper, Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const solutions = [
  {
    icon: Home,
    tag: "Panneau À Vendre",
    title: "Un panneau qui vend 24h/24",
    color: "blue",
    points: [
      "Visite virtuelle accessible immédiatement",
      "Description complète et photos HD",
      "Infos quartier intégrées",
      "Prise de rendez-vous en 1 clic",
    ],
    desc: "Un simple QR code sur votre panneau transforme un passant curieux en prospect qualifié, à toute heure, sans intervention de votre équipe.",
  },
  {
    icon: Building2,
    tag: "Vitrine d'agence",
    title: "Captez les passants même fermé",
    color: "purple",
    points: [
      "Formulaire de critères de recherche",
      "Dépôt de projet de vente",
      "Contact qualifié récupéré automatiquement",
      "Engagement avant même l'ouverture",
    ],
    desc: "Votre vitrine devient active en dehors des heures d'ouverture. Acheteurs et vendeurs laissent leurs coordonnées directement.",
  },
  {
    icon: Newspaper,
    tag: "Flyers",
    title: "Des flyers qui passent à l'action",
    color: "green",
    points: [
      "Estimation immobilière en ligne",
      "Envoi de photos du bien",
      "Dossier déjà préparé à votre arrivée",
      "Rendez-vous planifié automatiquement",
    ],
    desc: "Vos flyers de prospection deviennent interactifs. Les propriétaires peuvent initier leur projet de vente directement depuis la rue.",
  },
]

const colorMap = {
  blue: { bg: "bg-blue-50", text: "text-blue-600", badge: "bg-blue-100 text-blue-700", check: "text-blue-500" },
  purple: { bg: "bg-purple-50", text: "text-purple-600", badge: "bg-purple-100 text-purple-700", check: "text-purple-500" },
  green: { bg: "bg-green-50", text: "text-green-600", badge: "bg-green-100 text-green-700", check: "text-green-500" },
}

export function Solution() {
  return (
    <section id="solution" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-3">La solution</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            3 points stratégiques, un maximum d'impact
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            ImmoScan identifie les moments clés où vos prospects sont proches de passer à l'action
            et les convertit grâce à des QR codes intelligents.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {solutions.map(({ icon: Icon, tag, title, color, points, desc }) => {
            const c = colorMap[color as keyof typeof colorMap]
            return (
              <div key={tag} className="rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col">
                <div className="mb-4">
                  <Badge className={`${c.badge} border-0 mb-4 hover:${c.badge}`}>{tag}</Badge>
                  <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${c.text}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
                </div>
                <ul className="space-y-2 mt-auto">
                  {points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-gray-700">
                      <Check className={`w-4 h-4 ${c.check} mt-0.5 shrink-0`} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
