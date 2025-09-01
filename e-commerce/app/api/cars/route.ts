import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../lib/mongodb';
import Car from '../../../models/cars';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    
    const searchParams = request.nextUrl.searchParams;
    const searchTerm = searchParams.get('search') || '';
    const brand = searchParams.get('brand') || '';
    const year = searchParams.get('year') || '';
    const fuelType = searchParams.get('fuelType') || '';
    const priceRange = searchParams.get('priceRange') || '';

    // Build filter object
    const filter: any = {};
    
    if (searchTerm) {
      filter.Model = { $regex: searchTerm, $options: 'i' };
    }
    
    if (brand && brand !== 'all') {
      filter.Model = { $regex: brand, $options: 'i' };
    }
    
    if (year && year !== 'all') {
      filter['Year Released'] = { $gte: new Date(`${year}-01-01`), $lt: new Date(`${parseInt(year) + 1}-01-01`) };
    }
    
    if (fuelType && fuelType !== 'all') {
      filter['Fuel Type'] = fuelType;
    }
    
    if (priceRange && priceRange !== 'all') {
      switch (priceRange) {
        case 'under-30k':
          filter['Price RM'] = { $lt: 30000 };
          break;
        case '30k-40k':
          filter['Price RM'] = { $gte: 30000, $lt: 40000 };
          break;
        case 'over-40k':
          filter['Price RM'] = { $gte: 40000 };
          break;
      }
    }

    const cars = await Car.find(filter).limit(50);
    
    return NextResponse.json(cars);
  } catch (error) {
    console.error('Error fetching cars:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cars' },
      { status: 500 }
    );
  }
}