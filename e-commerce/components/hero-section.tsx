"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Search, DollarSign, TrendingUp } from "lucide-react"
import { useRouter } from "next/navigation"

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy")
  const [isFlipped, setIsFlipped] = useState(false)
  const [selectedBrand, setSelectedBrand] = useState("")
  const [selectedYear, setSelectedYear] = useState("")
  const router = useRouter()

  const handleSearch = () => {
    const params = new URLSearchParams()
    
    if (selectedBrand) {
      params.append('brand', selectedBrand)
    }
    
    if (selectedYear) {
      params.append('year', selectedYear)
    }

    router.push(`/buy-cars?${params.toString()}`)
  }

  return (
    <section
      className="min-h-screen flex items-center justify-center px-4 pt-16 bg-cover bg-center"
      style={{ backgroundImage: "" }}
    >
      <div className="max-w-4xl w-full">
        {/* Hero Card with Flip Animation */}
        <div
          className="relative w-full h-96 perspective-1000 cursor-pointer transition-transform"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div
            className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${isFlipped ? "rotate-y-180" : ""}`}
          >
            {/* Front Side */}
            <Card className="absolute inset-0 backface-hidden backdrop-blur-xl bg-white/20 dark:bg-black/20 border-white/30 dark:border-white/10 shadow-2xl">
              <CardContent className="p-8 h-full flex flex-col justify-center">
                <div className="text-center mb-8">
                  <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
                    Find Your Perfect
                    <span className="text-blue-600"> Car</span>
                  </h1>
                  <p className="text-lg">AI-powered price predictions for the best deals</p>
                </div>

                {/* Tab Content */}
                {activeTab === "buy" ? (
                  <div className="space-y-6">
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
                      <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                        <SelectTrigger className="w-full md:w-56 h-14 text-lg border-0 rounded-2xl backdrop-blur-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                          <SelectValue placeholder="Select Brand" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl shadow-lg border-0">
                          <SelectItem value="Toyota" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                            Toyota
                          </SelectItem>
                          <SelectItem value="Honda" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                            Honda
                          </SelectItem>
                          <SelectItem value="Proton" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                            Proton
                          </SelectItem>
                          <SelectItem value="Perodua" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                            Perodua
                          </SelectItem>
                          <SelectItem value="BMW" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                            BMW
                          </SelectItem>
                          <SelectItem value="Mercedes" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                            Mercedes-Benz
                          </SelectItem>
                        </SelectContent>
                      </Select>

                      <Select value={selectedYear} onValueChange={setSelectedYear}>
                        <SelectTrigger className="w-full md:w-56 h-14 text-lg border-0 rounded-2xl backdrop-blur-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                          <SelectValue placeholder="Select Year" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl shadow-lg border-0">
                          <SelectItem value="2024" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">2024</SelectItem>
                          <SelectItem value="2023" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">2023</SelectItem>
                          <SelectItem value="2022" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">2022</SelectItem>
                          <SelectItem value="2021" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">2021</SelectItem>
                          <SelectItem value="2020" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">2020</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {/* Search Button at Bottom */}
                    <div className="flex justify-center pt-2">
                      <Button
                        className="w-full md:w-56 h-14 text-lg border-0 rounded-2xl backdrop-blur-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSearch()
                        }}
                      >
                        <Search className="mr-3 h-5 w-5" />
                        Search Cars
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
                      <Input 
                        placeholder="Car Brand" 
                        className="w-full md:w-56 h-14 text-lg bg-white/60 dark:bg-black/50 border-0 rounded-2xl backdrop-blur-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 placeholder:text-gray-500" 
                      />
                      <Input 
                        placeholder="Model" 
                        className="w-full md:w-56 h-14 text-lg bg-white/60 dark:bg-black/50 border-0 rounded-2xl backdrop-blur-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 placeholder:text-gray-500" 
                      />
                      <Input 
                        placeholder="Year" 
                        className="w-full md:w-56 h-14 text-lg bg-white/60 dark:bg-black/50 border-0 rounded-2xl backdrop-blur-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 placeholder:text-gray-500" 
                      />
                    </div>
                    
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Back Side - Ads */}
            <Card className="absolute inset-0 backface-hidden rotate-y-180 backdrop-blur-xl bg-gradient-to-br from-orange-500/20 to-blue-600/20 border-white/30 dark:border-white/10 shadow-2xl">
              <CardContent className="p-8 h-full flex flex-col justify-center items-center text-center">
                <TrendingUp className="h-16 w-16 text-orange-500 mb-4" />
                <h2 className="text-3xl font-bold text-foreground mb-4">Premium Car Deals</h2>
                <p className="text-lg mb-6">
                  Get exclusive access to verified premium cars with detailed history reports
                </p>
                <Button className="bg-gradient-to-r from-blue-600 to-orange-500 text-white px-8 py-3 text-lg">
                  Explore Premium Cars
                </Button>
                <p className="text-sm text-muted-foreground mt-4">Click to flip back</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}