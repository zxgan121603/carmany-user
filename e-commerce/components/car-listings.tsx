"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Heart, Fuel, Calendar, MapPin, Search, Loader2 } from "lucide-react"
import { useSearchParams } from "next/navigation"

interface Car {
  _id: string;
  Model: string;
  Pic_1: string;
  "Year Released": string;
  "Price RM": number;
  "Original Price RM": number;
  "Mileage per KM": number;
  "Fuel Type": string;
  Transmission: string;
  "Exterior Color": string;
  "Interior Color": string;
  "Previous Owner": number;
  "Service Records": string;
  "Inspection Score"?: {
    Front: { score: number; pic: string };
    Right: { score: number; pic: string };
    Left: { score: number; pic: string };
    Back: { score: number; pic: string };
  };
}

export function CarListings() {
  const searchParams = useSearchParams()
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedBrand, setSelectedBrand] = useState("all")
  const [selectedYear, setSelectedYear] = useState("all")
  const [selectedFuelType, setSelectedFuelType] = useState("all")
  const [priceRange, setPriceRange] = useState("all")
  const [likedCars, setLikedCars] = useState<string[]>([])

  // Read URL parameters on component mount
  useEffect(() => {
    const brand = searchParams.get('brand')
    const year = searchParams.get('year')
    
    if (brand) {
      setSelectedBrand(brand)
    }
    if (year) {
      setSelectedYear(year)
    }
  }, [searchParams])

  useEffect(() => {
    fetchCars()
  }, [searchTerm, selectedBrand, selectedYear, selectedFuelType, priceRange])

  const fetchCars = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      
      if (searchTerm) params.append('search', searchTerm)
      if (selectedBrand !== 'all') params.append('brand', selectedBrand)
      if (selectedYear !== 'all') params.append('year', selectedYear)
      if (selectedFuelType !== 'all') params.append('fuelType', selectedFuelType)
      if (priceRange !== 'all') params.append('priceRange', priceRange)

      const response = await fetch(`/api/cars?${params}`)
      const data = await response.json()
      setCars(data)
    } catch (error) {
      console.error('Error fetching cars:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleLike = (carId: string) => {
    setLikedCars((prev) => (prev.includes(carId) ? prev.filter((id) => id !== carId) : [...prev, carId]))
  }

  // Helper function to extract brand from model name
  const getBrandFromModel = (model: string): string => {
    const brands = ['Toyota', 'Honda', 'BMW', 'Mercedes', 'Audi', 'Tesla', 'Proton', 'Perodua']
    const foundBrand = brands.find(brand => model.includes(brand))
    return foundBrand || model.split(' ')[0]
  }

  // Helper function to extract model name without brand
  const getModelName = (model: string): string => {
    const brands = ['Toyota', 'Honda', 'BMW', 'Mercedes', 'Audi', 'Tesla', 'Proton', 'Perodua']
    const brand = brands.find(b => model.includes(b))
    return brand ? model.replace(brand, '').trim() : model
  }

  // Calculate monthly payment (simplified)
  const calculateMonthlyPayment = (price: number): number => {
    return Math.round(price / 60) // 60 months loan
  }

  // Get condition based on inspection score
  const getCondition = (car: Car): string => {
    if (!car["Inspection Score"]) return "Good"
    
    const scores = Object.values(car["Inspection Score"]).map(side => side.score)
    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length
    
    if (avgScore >= 9) return "Excellent"
    if (avgScore >= 8) return "Very Good"
    if (avgScore >= 7) return "Good"
    return "Fair"
  }

  if (loading) {
    return (
      <div className="pt-20 px-4 pb-16">
        <div className="max-w-7xl mx-auto flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <span className="ml-2 text-lg">Loading cars...</span>
        </div>
      </div>
    )
  }

  const getImageUrl = (imagePath: string | undefined) => {
    if (!imagePath) return "/placeholder.svg";
    const cleanPath = imagePath.replace('/public', '');
    return cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  };

  return (
    <div className="pt-20 px-4 pb-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Buy Cars</h1>
          <p className="text-lg text-muted-foreground">Find your perfect secondhand car from our verified listings</p>
        </div>

        {/* Search and Filters Card */}
        <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 mb-8">
          <CardContent className="p-6">
            {/* Search */}
            <div className="relative mb-6">
              <Input
                placeholder="Search cars..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-14 text-sm border-0 rounded-2xl bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                <SelectTrigger className="w-full h-14 text-sm border-0 rounded-2xl backdrop-blur-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <SelectValue placeholder="Select Brand" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl shadow-lg border-0">
                  <SelectItem value="all" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    All Brands
                  </SelectItem>
                  <SelectItem value="Toyota" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Toyota
                  </SelectItem>
                  <SelectItem value="Honda" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Honda
                  </SelectItem>
                  <SelectItem value="Proton" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Proton
                  </SelectItem>
                  <SelectItem value="Perodua" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Perodua
                  </SelectItem>
                  <SelectItem value="BMW" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    BMW
                  </SelectItem>
                  <SelectItem value="Mercedes" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Mercedes-Benz
                  </SelectItem>
                  <SelectItem value="Audi" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Audi
                  </SelectItem>
                  <SelectItem value="Tesla" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Tesla
                  </SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-full h-14 text-sm border-0 rounded-2xl backdrop-blur-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <SelectValue placeholder="Select Year" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl shadow-lg border-0">
                  <SelectItem value="all" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    All Years
                  </SelectItem>
                  <SelectItem value="2024" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    2024
                  </SelectItem>
                  <SelectItem value="2023" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    2023
                  </SelectItem>
                  <SelectItem value="2022" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    2022
                  </SelectItem>
                  <SelectItem value="2021" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    2021
                  </SelectItem>
                  <SelectItem value="2020" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    2020
                  </SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedFuelType} onValueChange={setSelectedFuelType}>
                <SelectTrigger className="w-full h-14 text-sm border-0 rounded-2xl backdrop-blur-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <SelectValue placeholder="Fuel Type" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl shadow-lg border-0">
                  <SelectItem value="all" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    All Types
                  </SelectItem>
                  <SelectItem value="Petrol" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Petrol
                  </SelectItem>
                  <SelectItem value="Diesel" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Diesel
                  </SelectItem>
                  <SelectItem value="Electric" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Electric
                  </SelectItem>
                  <SelectItem value="Hybrid" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Hybrid
                  </SelectItem>
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-full h-14 text-sm border-0 rounded-2xl backdrop-blur-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl shadow-lg border-0">
                  <SelectItem value="all" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    All Prices
                  </SelectItem>
                  <SelectItem value="under-30k" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Under RM30k
                  </SelectItem>
                  <SelectItem value="30k-40k" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    RM30k - RM40k
                  </SelectItem>
                  <SelectItem value="over-40k" className="text-sm py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                    Over RM40k
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            Showing {cars.length} cars
          </p>
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => {
            const brand = getBrandFromModel(car.Model)
            const modelName = getModelName(car.Model)
            const year = new Date(car["Year Released"]).getFullYear()
            const monthlyPayment = calculateMonthlyPayment(car["Price RM"])
            const condition = getCondition(car)

            return (
              <Card
                key={car._id}
                className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 hover:bg-white/40 dark:hover:bg-black/40 transition-all duration-300 hover:scale-105 hover:shadow-xl group cursor-pointer"
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={getImageUrl(car.Pic_1)}
                      alt={car.Model}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleLike(car._id)
                      }}
                      className="absolute top-3 right-3 bg-white/80 dark:bg-black/80 hover:bg-white dark:hover:bg-black rounded-full"
                    >
                      <Heart className={`h-4 w-4 ${likedCars.includes(car._id) ? "fill-red-500 text-red-500" : ""}`} />
                    </Button>
                    <Badge className="absolute bottom-3 left-3 bg-orange-500 text-white">
                      RM{monthlyPayment}/month
                    </Badge>
                    <Badge className="absolute top-3 left-3 bg-green-500 text-white">{condition}</Badge>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">
                          {brand} {modelName}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <p className="text-2xl font-bold text-blue-600">RM{car["Price RM"].toLocaleString()}</p>
                          {car["Original Price RM"] > car["Price RM"] && (
                            <p className="text-sm text-muted-foreground line-through">
                              RM{car["Original Price RM"].toLocaleString()}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {year}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {car["Mileage per KM"].toLocaleString()} km
                      </div>
                      <div className="flex items-center">
                        <Fuel className="h-4 w-4 mr-1" />
                        {car["Fuel Type"]}
                      </div>
                      <div className="flex items-center">
                        <span className="text-xs mr-1">⚙️</span>
                        {car.Transmission}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="secondary" className="text-xs">
                        {car["Exterior Color"]}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {car["Interior Color"]}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {car["Previous Owner"]} Owner
                      </Badge>
                    </div>

                    <div className="flex space-x-2">
                      <Button
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => (window.location.href = `/car/${car._id}`)}
                      >
                        View Details
                      </Button>
                      <Button
                        variant="outline"
                        className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white bg-transparent"
                      >
                        Contact
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {cars.length === 0 && !loading && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🚗</div>
            <h3 className="text-2xl font-bold text-foreground mb-2">No cars found</h3>
            <p className="text-muted-foreground">Try adjusting your search filters</p>
          </div>
        )}
      </div>
    </div>
  )
}