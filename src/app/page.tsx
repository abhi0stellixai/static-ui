import Header from "@/components/Header"
import HeroSECTION from "@/components/HeroSECTION"
import CompaniesSection from "@/components/CompaniesSection"

export default function Home() {
  return (
    <>
      <Header />

      <main className="w-full flex justify-center min-h-screen">
        <div className="w-full max-w-6xl border-l border-r border-gray-200">
          <HeroSECTION />
          <CompaniesSection />
        </div>
      </main>
    </>
  )
}
