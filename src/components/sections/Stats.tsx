import { useAgencyStats } from "@/hooks/useProperties"
import { Skeleton } from "@/components/ui/skeleton"

export function Stats() {
  const { data: stats, isLoading } = useAgencyStats()

  return (
    <section className="py-16 px-4 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-gray-400 text-sm uppercase tracking-wide mb-10">
          Résultats moyens observés chez nos clients
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <Skeleton className="h-10 w-20 bg-gray-700" />
                <Skeleton className="h-4 w-24 bg-gray-700" />
              </div>
            ))
          ) : (
            <>
              <StatItem value={`+${stats!.monthlyGrowth}%`} label="leads / mois" />
              <StatItem value={stats!.totalScans.toString()} label="scans / mois" />
              <StatItem value={`${stats!.conversionRate}%`} label="taux de conversion" />
              <StatItem value={stats!.avgTimeToContact} label="délai de contact" />
              <StatItem value={`${stats!.activeProperties}`} label="biens actifs" />
              <StatItem value={`${stats!.totalLeads}`} label="leads générés" />
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-3xl md:text-4xl font-bold text-white mb-1">{value}</p>
      <p className="text-gray-400 text-sm">{label}</p>
    </div>
  )
}
