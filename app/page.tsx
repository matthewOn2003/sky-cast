import { Header } from '@/components/weather/Header'
import { WeatherDashboard } from '@/components/weather/WeatherDashboard'

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <WeatherDashboard />
    </main>
  )
}