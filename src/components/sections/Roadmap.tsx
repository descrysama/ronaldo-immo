const steps = [
  {
    num: "01",
    title: "Installation des QR codes",
    desc: "Nous imprimons et installons les QR codes sur vos supports existants : panneaux, vitrine, flyers.",
    duration: "J+0 → J+1",
  },
  {
    num: "02",
    title: "Configuration des pages",
    desc: "On configure ensemble les pages dédiées à vos biens et les formulaires adaptés à vos besoins.",
    duration: "J+1 → J+3",
  },
  {
    num: "03",
    title: "Phase de test",
    desc: "On vérifie que tout fonctionne parfaitement et que l'expérience utilisateur est fluide.",
    duration: "J+3 → J+5",
  },
  {
    num: "04",
    title: "Mise en service",
    desc: "La solution est opérationnelle. Vous commencez à recevoir vos premiers leads qualifiés.",
    duration: "J+5",
  },
]

export function Roadmap() {
  return (
    <section className="py-20 px-4 bg-blue-50/40">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-3">Déploiement</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Opérationnel en moins d'une semaine
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Un déploiement rapide, sans perturber votre activité. On s'occupe de tout.
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-blue-200 mx-24" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.num} className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4 relative z-10 shadow-lg shadow-blue-200">
                  {step.num}
                </div>
                <p className="text-xs text-blue-500 font-medium mb-2">{step.duration}</p>
                <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
