"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, TrendingDown, Car, DollarSign, Users, Calendar, Filter } from "lucide-react"

// Sample data for charts
const priceData = [
  { month: "Jan", Toyota: 28500, Honda: 24900, BMW: 42000, Mercedes: 38500, Audi: 35900, Tesla: 41000 },
  { month: "Feb", Toyota: 28200, Honda: 24600, BMW: 41500, Mercedes: 38000, Audi: 35400, Tesla: 40500 },
  { month: "Mar", Toyota: 27900, Honda: 24300, BMW: 41000, Mercedes: 37500, Audi: 34900, Tesla: 40000 },
  { month: "Apr", Toyota: 27600, Honda: 24000, BMW: 40500, Mercedes: 37000, Audi: 34400, Tesla: 39500 },
  { month: "May", Toyota: 27300, Honda: 23700, BMW: 40000, Mercedes: 36500, Audi: 33900, Tesla: 39000 },
  { month: "Jun", Toyota: 27000, Honda: 23400, BMW: 39500, Mercedes: 36000, Audi: 33400, Tesla: 38500 },
]

const salesData = [
  { brand: "Toyota", sales: 145, growth: 12.5 },
  { brand: "Honda", sales: 132, growth: 8.3 },
  { brand: "BMW", sales: 89, growth: -2.1 },
  { brand: "Mercedes", sales: 76, growth: 15.7 },
  { brand: "Audi", sales: 68, growth: 5.2 },
  { brand: "Tesla", sales: 54, growth: 23.8 },
]

const marketShareData = [
  { name: "Toyota", value: 25.3, color: "#3b82f6" },
  { name: "Honda", value: 22.1, color: "#10b981" },
  { name: "BMW", value: 15.8, color: "#f97316" },
  { name: "Mercedes", value: 13.2, color: "#8b5cf6" },
  { name: "Audi", value: 12.4, color: "#ef4444" },
  { name: "Others", value: 11.2, color: "#6b7280" },
]

const inventoryData = [
  { category: "Sedans", count: 234, percentage: 35.2 },
  { category: "SUVs", count: 189, percentage: 28.4 },
  { category: "Hatchbacks", count: 156, percentage: 23.5 },
  { category: "Coupes", count: 87, percentage: 13.1 },
]

const COLORS = ["#3b82f6", "#10b981", "#f97316", "#8b5cf6", "#ef4444", "#6b7280"]

export function DashboardAnalytics() {
  const [selectedBrand, setSelectedBrand] = useState("all")
  const [selectedYear, setSelectedYear] = useState("all")
  const [selectedModel, setSelectedModel] = useState("all")
  const [timeRange, setTimeRange] = useState("6months")

  const filteredPriceData = priceData.filter((_, index) => {
    if (timeRange === "3months") return index >= 3
    if (timeRange === "1year") return true
    return true // 6months default
  })

  return (
    <div className="pt-20 px-4 pb-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Market Analytics</h1>
          <p className="text-lg text-muted-foreground">Comprehensive insights into the secondhand car market</p>
        </div>

        {/* Filters */}
        <Card className="backdrop-blur-md bg-white/20 dark:bg-black/20 border-white/30 dark:border-white/10 mb-8 transition-transform duration-300 hover:scale-[1.02]">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="w-full h-14 text-lg border-0 rounded-2xl backdrop-blur-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <SelectValue placeholder="Brand" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl shadow-lg border-0">
                <SelectItem value="all" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  All Brands
                </SelectItem>
                <SelectItem value="Toyota" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  Toyota
                </SelectItem>
                <SelectItem value="Honda" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  Honda
                </SelectItem>
                <SelectItem value="BMW" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  BMW
                </SelectItem>
                <SelectItem value="Mercedes" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  Mercedes
                </SelectItem>
                <SelectItem value="Audi" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  Audi
                </SelectItem>
                <SelectItem value="Tesla" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  Tesla
                </SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedModel} onValueChange={setSelectedModel}>
              <SelectTrigger className="w-full h-14 text-lg border-0 rounded-2xl backdrop-blur-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <SelectValue placeholder="Model" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl shadow-lg border-0">
                <SelectItem value="all" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  All Models
                </SelectItem>
                <SelectItem value="Camry" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  Camry
                </SelectItem>
                <SelectItem value="Civic" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  Civic
                </SelectItem>
                <SelectItem value="X3" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  X3
                </SelectItem>
                <SelectItem value="C-Class" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  C-Class
                </SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-full h-14 text-lg border-0 rounded-2xl backdrop-blur-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl shadow-lg border-0">
                <SelectItem value="all" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  All Years
                </SelectItem>
                <SelectItem value="2023" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  2023
                </SelectItem>
                <SelectItem value="2022" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  2022
                </SelectItem>
                <SelectItem value="2021" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  2021
                </SelectItem>
                <SelectItem value="2020" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  2020
                </SelectItem>
              </SelectContent>
            </Select>

            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-full h-14 text-lg border-0 rounded-2xl backdrop-blur-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <SelectValue placeholder="Time Range" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl shadow-lg border-0">
                <SelectItem value="3months" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  Last 3 Months
                </SelectItem>
                <SelectItem value="6months" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  Last 6 Months
                </SelectItem>
                <SelectItem value="1year" className="text-lg py-3 hover:bg-white/30 dark:hover:bg-white/10 rounded-lg transition">
                  Last Year
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 transition-transform duration-300 hover:scale-[1.02]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Listings</p>
                  <p className="text-3xl font-bold text-foreground">1,247</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600 font-semibold">+12.5%</span>
                  </div>
                </div>
                <div className="p-3 bg-blue-600/20 rounded-full">
                  <Car className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 transition-transform duration-300 hover:scale-[1.02]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Price</p>
                  <p className="text-3xl font-bold text-foreground">$32,450</p>
                  <div className="flex items-center mt-2">
                    <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                    <span className="text-sm text-red-600 font-semibold">-3.2%</span>
                  </div>
                </div>
                <div className="p-3 bg-green-600/20 rounded-full">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 transition-transform duration-300 hover:scale-[1.02]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Buyers</p>
                  <p className="text-3xl font-bold text-foreground">8,932</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600 font-semibold">+18.7%</span>
                  </div>
                </div>
                <div className="p-3 bg-orange-600/20 rounded-full">
                  <Users className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 transition-transform duration-300 hover:scale-[1.02]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Days Listed</p>
                  <p className="text-3xl font-bold text-foreground">23</p>
                  <div className="flex items-center mt-2">
                    <TrendingDown className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600 font-semibold">-5.1%</span>
                  </div>
                </div>
                <div className="p-3 bg-purple-600/20 rounded-full">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Price Trends Chart */}
          <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 transition-transform duration-300 hover:scale-[1.02]">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Price Trends by Brand</span>
                <Badge variant="secondary">AI Predicted</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={filteredPriceData}>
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
                    <Line type="monotone" dataKey="Toyota" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="Honda" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="BMW" stroke="#f97316" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="Mercedes" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4 }} />
                    <Line
                      type="monotone"
                      dataKey="Tesla"
                      stroke="#ef4444"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      strokeDasharray="5 5"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Sales Volume Chart */}
          <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 transition-transform duration-300 hover:scale-[1.02]">
            <CardHeader>
              <CardTitle>Monthly Sales Volume</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffffff" opacity={1.0} />
                    <XAxis dataKey="brand" stroke="#ffffffff" fontSize={12} />
                    <YAxis stroke="#ffffffff" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(0, 0, 0, 0.9)",
                        border: "none",
                        borderRadius: "8px",
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                      }}
                    />
                    <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Market Share */}
          <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 transition-transform duration-300 hover:scale-[1.02]">
            <CardHeader>
              <CardTitle>Market Share</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={marketShareData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {marketShareData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => [`${value}%`, "Market Share"]} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {marketShareData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                      <span>{item.name}</span>
                    </div>
                    <span className="font-semibold">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Inventory Distribution */}
          <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 transition-transform duration-300 hover:scale-[1.02]">
            <CardHeader>
              <CardTitle>Inventory by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {inventoryData.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{item.category}</span>
                      <span className="text-muted-foreground">{item.count} cars</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <div className="text-right text-xs text-muted-foreground">{item.percentage}%</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Performers */}
          <Card className="backdrop-blur-md bg-white/30 dark:bg-black/30 border-white/30 dark:border-white/10 transition-transform duration-300 hover:scale-[1.02]">
            <CardHeader>
              <CardTitle>Top Performing Models</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {salesData.slice(0, 5).map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-white/50 dark:bg-black/50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {index + 1}
                      </div>
                      <span className="font-medium">{item.brand}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{item.sales} sales</p>
                      <div className="flex items-center">
                        {item.growth >= 0 ? (
                          <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-600 mr-1" />
                        )}
                        <span
                          className={`text-xs font-semibold ${item.growth >= 0 ? "text-green-600" : "text-red-600"}`}
                        >
                          {item.growth >= 0 ? "+" : ""}
                          {item.growth}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
