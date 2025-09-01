"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"
import { TrendingUp, TrendingDown } from "lucide-react"

const priceData = [
  { "month": "Jan", "predictedPrice": 46700 },
  { "month": "Feb", "predictedPrice": 45000 },
  { "month": "Mar", "predictedPrice": 42000 },
  { "month": "Apr", "predictedPrice": 38000 },
  { "month": "May", "predictedPrice": 32000 },
  { "month": "Jun", "predictedPrice": 29600 },
  { "month": "Jul", "predictedPrice": 29200 },
  { "month": "Aug", "predictedPrice": 28800 }
]

interface PriceTrendChartProps {
  car: {
    brand: string
    model: string
    price: number
  }
}

export function PriceTrendChart({ car }: PriceTrendChartProps) {
  const currentPrice = car.price
  const previousPrice = priceData[priceData.length - 2]?.predictedPrice || currentPrice
  const priceChange = currentPrice - previousPrice
  const priceChangePercent = ((priceChange / previousPrice) * 100).toFixed(1)
  
  // Generate a random market average for display in the card
  const marketAverage = 46500

  return (
    <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 mb-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Price Trends</span>
          <div className="flex items-center space-x-2">
              <TrendingDown className="h-5 w-5 text-red-600" />
              <span className= "text-red-600">
                38.5%
              </span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <div className="grid grid-cols-3 gap-4 text-center ">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
              <p className="text-sm text-muted-foreground">Market Average</p>
              <p className="text-lg font-bold text-blue-600">
                ${marketAverage.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
              <p className="text-sm text-muted-foreground">AI Predicted (8 Months)</p>
              <p className="text-lg font-bold text-green-600">
                ${priceData[priceData.length - 1].predictedPrice.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
              <p className="text-sm text-muted-foreground">Current Price</p>
              <p className="text-lg font-bold text-orange-600">${currentPrice.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={priceData}>
              <defs>
                <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(0, 0, 0, 0.9)",
                  border: "none",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
              />
              <Area
                type="monotone"
                dataKey="predictedPrice"
                stroke="#10b981"
                strokeWidth={2}
                fill="url(#predictedGradient)"
                name="AI Predicted"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 text-sm text-muted-foreground">
          <p>
            AI analysis suggests this {car.brand} {car.model} is priced{" "}
            after 8 months at ${priceData[priceData.length - 1].predictedPrice.toLocaleString()}.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}