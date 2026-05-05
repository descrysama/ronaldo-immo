import { Clock, Filter, PhoneCall, FileX } from "lucide-react"

const problems = [
  {
    icon: Filter,
    title: "Leads non qualifiés",
    desc: "Vous recevez des demandes vagues qui nécessitent de nombreux échanges avant de savoir si le prospect est sérieux.",
  },
  {
    icon: FileX,
    title: "Supports passifs",
    desc: "Vos panneaux et flyers attirent l'attention mais ne déclenchent aucune action concrète sans démarche supplémentaire.",
  },
  {
    icon: Clock,
    title: "Manque de réactivité",
    desc: "L'accès à l'information n'est pas immédiat. Les prospects doivent multiplier les appels et emails pour obtenir des détails.",
  },
  {
    icon: PhoneCall,
    title: "Opportunités manquées",
    desc: "Hors horaires d'ouverture, aucun outil ne permet de capturer l'intérêt d'un passant qui découvre votre vitrine.",
  },
]

export function Problem() {
  return (
    <section id="probleme" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-3">Le constat</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Le marché se digitalise, mais le terrain reste à la traîne
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            En tant qu'agence immobilière, vous faites face à des défis qui ralentissent votre activité
            et vous font perdre des opportunités chaque jour.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problems.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-xl p-6 border border-gray-200 flex gap-4">
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-600 rounded-2xl p-8 text-white text-center">
          <p className="text-2xl font-bold mb-2">
            Il manque un lien entre votre présence terrain et le digital.
          </p>
          <p className="text-blue-200 text-lg">C'est exactement ce qu'ImmoScan résout.</p>
        </div>
      </div>
    </section>
  )
}
