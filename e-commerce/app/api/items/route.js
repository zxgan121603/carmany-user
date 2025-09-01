// app/api/debug/route.js
import dbConnect from '../../../lib/mongodb';
import mongoose from 'mongoose';

export async function GET() {
  try {
    await dbConnect();
    
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    const carlist = db.collection('Carlist');
    const count = await carlist.countDocuments();
    const sampleDoc = await carlist.findOne();
    
    return Response.json({
      database: db.databaseName,
      collections: collections.map(c => c.name),
      carlistCount: count,
      sample: sampleDoc
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}