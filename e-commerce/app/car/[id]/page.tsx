// app/car/[id]/page.tsx
import { CarDetail } from "@/components/car-detail"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import dbConnect from "@/lib/mongodb"
import Car from "@/models/cars"
import { notFound } from "next/navigation"
import mongoose from "mongoose"

// Fetch car data from MongoDB
async function getCarById(id: string) {
  try {
    await dbConnect()
    
    console.log("Looking for car with ID:", id)
    
    let car
    
    // Method 1: Try to convert to ObjectId and find
    if (mongoose.Types.ObjectId.isValid(id)) {
      car = await Car.findById(new mongoose.Types.ObjectId(id)).lean()
    }
    
    // Method 2: If not found or not a valid ObjectId, try as string
    if (!car) {
      car = await Car.findOne({ _id: id }).lean()
    }
    
    // Method 3: Try with any field that might contain the ID
    if (!car) {
      car = await Car.findOne({ $or: [
        { _id: id },
        { id: id }
      ]}).lean()
    }
    
    if (!car) {
      console.log("Car not found with ID:", id)
      notFound()
    }
    
    console.log("Found car:", car)
    
    // Convert MongoDB document to plain object
    const carData = JSON.parse(JSON.stringify(car))
    
    return carData
  } catch (error) {
    console.error("Error in getCarById:", error)
    notFound()
  }
}

export default async function CarDetailPage({ params }: { params: { id: string } }) {
  try {
    const car = await getCarById(params.id)
    return (
      <main className="min-h-screen bg-gradient-to-br from-black-400 dark:via-gray-900 dark:to-gray-800">
        <Navbar />
        <CarDetail car={car} />
        <Footer />
      </main>
    )
  } catch (error) {
    notFound()
  }
}