import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import SubmittedCar from '@/models/SubmittedCar';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    
    const carData = await request.json();
    
    // Create new car document
    const newCar = new SubmittedCar(carData);
    await newCar.save();
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Car data saved successfully',
        carId: newCar._id 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error saving car data:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to save car data' 
      },
      { status: 500 }
    );
  }
}