import { useQuery } from "@tanstack/react-query"
import { fakeProperties, agencyStats, testimonials } from "@/data/fakeData"

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function useProperties() {
  return useQuery({
    queryKey: ["properties"],
    queryFn: async () => {
      await delay(600)
      return fakeProperties
    },
  })
}

export function useProperty(id: string) {
  return useQuery({
    queryKey: ["property", id],
    queryFn: async () => {
      await delay(400)
      return fakeProperties.find((p) => p.id === id) ?? null
    },
  })
}

export function useAgencyStats() {
  return useQuery({
    queryKey: ["agencyStats"],
    queryFn: async () => {
      await delay(300)
      return agencyStats
    },
  })
}

export function useTestimonials() {
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      await delay(200)
      return testimonials
    },
  })
}
