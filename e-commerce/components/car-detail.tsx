"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Heart,
  Share2,
  Calendar,
  MapPin,
  Fuel,
  Car,
  Shield,
  Star,
  Phone,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react"
import { PriceTrendChart } from "@/components/price-trend-chart"

interface Car {
  id: string
  Model: string
  Pic_1?: string
  Pic_2?: string
  "Engine CC"?: number
  "Year Released"?: string
  "Mileage per KM"?: number
  "Horse Power"?: number
  Transmission?: string
  "Registration Date"?: string
  "Principal Warranty"?: string
  "Fuel Type"?: string
  "Fuel Consumption per KM"?: number
  "Torque RPM"?: number
  Cylinders?: number
  Seat?: number
  "Price RM"?: number
  "Original Price RM"?: number
  "Discounted Price RM"?: number
  Engine?: string
  Drivetrain?: string
  "Exterior Color"?: string
  "Interior Color"?: string
  Accident?: string
  "Previous Owner"?: number
  "Service Records"?: string
  "Inspection Score"?: {
    Front?: {
      score?: number
      pic?: string
    }
    Right?: {
      score?: number
      pic?: string
    }
    Left?: {
      score?: number
      pic?: string
    }
    Back?: {
      score?: number
      pic?: string
    }
  }
  location?: string
  features?: string[]
  condition?: string
  mpg?: string
  downPaymentPercent?: number
  loanTenureMonths?: number
  apr?: number
}

const reviews = [
  {
    id: 1,
    name: "John Smith",
    rating: 5,
    date: "2 weeks ago",
    comment: "Excellent car with great fuel economy. Very reliable and comfortable for daily commuting.",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    rating: 4,
    date: "1 month ago",
    comment: "Good value for money. The hybrid system works perfectly and the interior is well-maintained.",
  },
  {
    id: 3,
    name: "Mike Davis",
    rating: 5,
    date: "2 months ago",
    comment: "Smooth driving experience. The seller was honest about the car's condition.",
  },
]

interface CarDetailProps {
  car: Car
}

export function CarDetail({ car }: CarDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [selectedInspectionImage, setSelectedInspectionImage] = useState<string | null>(null)
  const [downPaymentPercent, setDownPaymentPercent] = useState(car.downPaymentPercent ?? 20)
  const [loanTenureMonths, setLoanTenureMonths] = useState(car.loanTenureMonths ?? 60)
  const [apr, setApr] = useState(car.apr ?? 0.045)

  // Use actual images from the car data (remove '/public' prefix for Next.js)
  const carImages = [
    car.Pic_1?.replace('/public', ''),
    car.Pic_2?.replace('/public', ''),
  ].filter(Boolean) as string[];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % carImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + carImages.length) % carImages.length)
  }

  // Helper function to get image URL
  const getImageUrl = (imagePath: string | undefined) => {
    if (!imagePath) return "/placeholder.svg";
    // Remove '/public' prefix if it exists and add leading slash
    const cleanPath = imagePath.replace('/public', '');
    return cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  };

  // Safe value accessors with fallbacks
  const getPrice = () => car["Price RM"] || 0
  const getMileage = () => car["Mileage per KM"] || 0
  const getInspectionScore = () => car["Inspection Score"] || {}

  const discountedPrice = getPrice()
  const downPayment = (downPaymentPercent / 100) * discountedPrice
  const loanAmount = discountedPrice - downPayment
  const monthlyPayment = loanAmount * (1 + apr * (loanTenureMonths / 12)) / loanTenureMonths

  // Extract year from the date string with fallback
  const carYear = car["Year Released"] ? new Date(car["Year Released"]).getFullYear() : "N/A"

  return (
    <div className="pt-16">
      {/* Image Modal */}
      {selectedInspectionImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedInspectionImage(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <img
              src={getImageUrl(selectedInspectionImage)}
              alt="Inspection detail"
              className="w-full h-auto object-contain"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white"
              onClick={() => setSelectedInspectionImage(null)}
            >
              ×
            </Button>
          </div>
        </div>
      )}

      {/* Hero Image Section */}
      <div className="relative h-96 bg-gradient-to-b from-gray-900 to-gray-700 dark:from-black dark:to-gray-900">
        <div className="absolute inset-0 bg-gradient-to-t" />
        <img
          src={getImageUrl(carImages[currentImageIndex])}
          alt={car.Model || "Car image"}
          className="w-full h-full object-cover "
        />

        {/* Image Navigation - Only show if there are multiple images */}
        {carImages.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </>
        )}

        {/* Image Indicators - Only show if there are multiple images */}
        {carImages.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {carImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-3 h-3 rounded-full ${index === currentImageIndex ? "bg-white" : "bg-white/50"}`}
              />
            ))}
          </div>
        )}

        {/* Overlay Content */}
        <div className="absolute bottom-8 left-8 text-white">
          <h1 className="text-4xl font-bold mb-2">
            {car.Model || "Unknown Model"}
          </h1>
          <div className="flex items-center space-x-4 text-lg">
            <span className="flex items-center">
              <MapPin className="h-5 w-5 mr-1" />
              {car.location || "Kuala Lumpur"}
            </span>
            <span className="flex items-center">
              <Calendar className="h-5 w-5 mr-1" />
              {getMileage().toLocaleString()} km
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="absolute top-8 right-8 flex space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsLiked(!isLiked)}
            className="bg-white/20 hover:bg-white/30 text-white"
          >
            <Heart className={`h-5 w-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
          <Button variant="ghost" size="icon" className="bg-white/20 hover:bg-white/30 text-white">
            <Share2 className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Key Details Card */}
            <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 mb-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <h2 className="text-3xl font-bold text-foreground">RM {discountedPrice.toLocaleString()}</h2>
                      {car["Original Price RM"] && car["Original Price RM"] > discountedPrice && (
                        <span className="text-lg text-muted-foreground line-through">
                          RM {car["Original Price RM"].toLocaleString()}
                        </span>
                      )}
                    </div>
                    <p className="text-lg text-orange-500 font-semibold">RM {monthlyPayment.toFixed(2)}/month</p>
                  </div>
                  <Badge className="bg-green-500 text-white text-lg px-3 py-1">{car.condition || "Excellent"}</Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <Calendar className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                    <p className="text-sm text-muted-foreground">Year</p>
                    <p className="font-semibold">{carYear}</p>
                  </div>
                  <div className="text-center">
                    <MapPin className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                    <p className="text-sm text-muted-foreground">Mileage</p>
                    <p className="font-semibold">{getMileage().toLocaleString()} km</p>
                  </div>
                  <div className="text-center">
                    <Fuel className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                    <p className="text-sm text-muted-foreground">Fuel Type</p>
                    <p className="font-semibold">{car["Fuel Type"] || "N/A"}</p>
                  </div>
                  <div className="text-center">
                    <Car className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                    <p className="text-sm text-muted-foreground">Transmission</p>
                    <p className="font-semibold">{car.Transmission || "N/A"}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs Section */}
            <Tabs defaultValue="overview" className="mb-8">
              <TabsList className="grid w-full grid-cols-4 bg-white/20 dark:bg-black/20">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="report">Report</TabsTrigger>
                <TabsTrigger value="financing">Financing</TabsTrigger>
                <TabsTrigger value="trends">Price Trends</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6">
                <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 mb-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  <CardHeader>
                    <CardTitle>Vehicle Specifications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Engine</span>
                          <span className="font-semibold">{car.Engine || "N/A"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Drivetrain</span>
                          <span className="font-semibold">{car.Drivetrain || "N/A"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Exterior Color</span>
                          <span className="font-semibold">{car["Exterior Color"] || "N/A"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Interior Color</span>
                          <span className="font-semibold">{car["Interior Color"] || "N/A"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Engine CC</span>
                          <span className="font-semibold">{car["Engine CC"] ? `${car["Engine CC"]} cc` : "N/A"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Horse Power</span>
                          <span className="font-semibold">{car["Horse Power"] ? `${car["Horse Power"]} HP` : "N/A"}</span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Fuel Consumption</span>
                          <span className="font-semibold">{car["Fuel Consumption per KM"] ? `${car["Fuel Consumption per KM"]} L/100km` : "N/A"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Torque RPM</span>
                          <span className="font-semibold">{car["Torque RPM"] ? `${car["Torque RPM"]} RPM` : "N/A"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Cylinders</span>
                          <span className="font-semibold">{car.Cylinders || "N/A"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Seats</span>
                          <span className="font-semibold">{car.Seat || "N/A"}</span>
                        </div>
                      </div>
                    </div>

                    {car.features && car.features.length > 0 && (
                      <div className="mt-6">
                        <h4 className="font-semibold mb-3">Features</h4>
                        <div className="flex flex-wrap gap-2">
                          {car.features.map((feature: string) => (
                            <Badge key={feature} variant="secondary">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="report" className="mt-6">
                <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 mb-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Shield className="h-5 w-5 mr-2 text-green-600" />
                      Vehicle History Report
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-white/50 dark:bg-black/50 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
                          <p className="text-2xl font-bold text-green-600">{car.Accident === "No" ? "0" : car.Accident || "N/A"}</p>
                          <p className="text-sm text-muted-foreground">Accidents</p>
                        </div>
                        <div className="text-center p-4 bg-white/50 dark:bg-black/50 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
                          <p className="text-2xl font-bold text-blue-600">{car["Previous Owner"] || "N/A"}</p>
                          <p className="text-sm text-muted-foreground">Previous Owner</p>
                        </div>
                        <div className="text-center p-4 bg-white/50 dark:bg-black/50 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
                          <p className="text-2xl font-bold text-orange-600">{car["Service Records"] || "N/A"}</p>
                          <p className="text-sm text-muted-foreground">Service Records</p>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Inspection Score</h4>
                        <div className="grid grid-cols-2 gap-4">
                          {Object.entries(getInspectionScore()).map(([side, data]) => (
                            <div key={side} className="text-center p-4 bg-white/50 dark:bg-black/50 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
                              <div className="flex justify-between items-center mb-3">
                                <span className="capitalize font-semibold">{side}</span>
                                <span className="text-lg font-bold">{data?.score || 0}/100</span>
                              </div>
                              <Progress value={data?.score || 0} className="h-2 mb-3" />
                              {data?.pic && (
                                <div
                                  className="relative group cursor-pointer"
                                  onClick={() => { if (data?.pic) setSelectedInspectionImage(data.pic) }}
                                >
                                  <img
                                    src={getImageUrl(data.pic)}
                                    alt={`${side} inspection`}
                                    className="w-full h-48 object-contain rounded-lg bg-gray"
                                  />
                                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-lg">
                                    <ZoomIn className="h-8 w-8 text-white" />
                                    <span className="text-white ml-1">Click to enlarge</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="financing" className="mt-6">
                <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 mb-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  <CardHeader>
                    <CardTitle>Financing Options</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
                        <h4 className="font-semibold text-blue-800 dark:text-blue-400 mb-2">Standard Loan</h4>
                        <p className="text-2xl font-bold text-blue-600 mb-1">
                          RM {monthlyPayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/month
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {loanTenureMonths} months • {(apr * 100).toFixed(2)}% APR
                        </p>
                        <Button className="w-full mt-3 bg-blue-600 hover:bg-blue-700">Apply Now</Button>
                      </div>

                      <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
                        <h4 className="font-semibold text-orange-800 dark:text-orange-400 mb-2">Lease Option</h4>
                        <p className="text-2xl font-bold text-orange-600 mb-1">
                          RM {Math.round(monthlyPayment * 0.7).toLocaleString()}/month
                        </p>
                        <p className="text-sm text-muted-foreground">36 months • 12k miles/year</p>
                        <Button
                          variant="outline"
                          className="w-full mt-3 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white bg-transparent"
                        >
                          Learn More
                        </Button>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-white/50 dark:bg-black/50 rounded-lg">
                      <h4 className="font-semibold mb-3">Loan Calculator</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-muted-foreground">Vehicle Price</p>
                          <p className="font-semibold">RM {discountedPrice.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Down Payment %</p>
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={downPaymentPercent}
                            onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                            className="w-full border rounded px-2 py-1"
                          />
                        </div>
                        <div>
                          <p className="text-muted-foreground">Loan Tenure (Months)</p>
                          <input
                            type="number"
                            min={1}
                            value={loanTenureMonths}
                            onChange={(e) => setLoanTenureMonths(Number(e.target.value))}
                            className="w-full border rounded px-2 py-1"
                          />
                        </div>
                        <div>
                          <p className="text-muted-foreground">APR %</p>
                          <input
                            type="number"
                            min={0}
                            step={0.01}
                            value={(apr * 100).toFixed(2)}
                            onChange={(e) => setApr(Number(e.target.value) / 100)}
                            className="w-full border rounded px-2 py-1"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Down Payment</p>
                          <p className="font-semibold">RM {Math.round(downPayment).toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Loan Amount</p>
                          <p className="font-semibold">RM {Math.round(loanAmount).toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Monthly Payment</p>
                          <p className="font-semibold">
                            RM {monthlyPayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Total Interest</p>
                          <p className="font-semibold">
                            RM {Math.round(monthlyPayment * loanTenureMonths - loanAmount).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="trends" className="mt-6">
                <PriceTrendChart car={{
                  brand: car.Model || "Unknown",
                  model: car.Model || "Unknown",
                  price: car["Price RM"] || 0
                }} />
              </TabsContent>
            </Tabs>

            {/* Reviews Section */}
            <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 mb-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Customer Reviews</span>
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">(4.7 out of 5)</span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="p-4 bg-white/50 dark:bg-black/50 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold">{review.name}</span>
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-3 w-3 ${star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-muted-foreground">{review.date}</span>
                      </div>
                      <p className="text-sm">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 mb-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-lgbackdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 sticky top-24 transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Car className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold">CarMarket Certified</h3>
                  <p className="text-sm text-muted-foreground">Verified dealer</p>
                </div>

                <div className="space-y-3 mb-6">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Dealer
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white bg-transparent"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Schedule Test Drive
                  </Button>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                  <p>Response time: Usually within 1 hour</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recommended Cars */}
      </div>
    </div>
  )
}