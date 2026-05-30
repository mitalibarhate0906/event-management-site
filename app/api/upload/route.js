export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';
import { isAdmin } from '../../../middleware/auth';

// Cloudinary connection configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(req) {
  try {
    // Admin middleware authorization check
    const adminUser = await isAdmin(req);
    if (!adminUser) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin authorization required.' },
        { status: 403 }
      );
    }

    // Parse form multipart data
    const formData = await req.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json(
        { error: 'No file detected in upload request.' },
        { status: 400 }
      );
    }

    // Resilience: Fallback mock if Cloudinary is not configured in .env.local
    const isMock = !process.env.CLOUDINARY_CLOUD_NAME || 
                   process.env.CLOUDINARY_CLOUD_NAME === 'your_cloudinary_cloud_name';

    if (isMock) {
      console.log('----------------------------------------------------');
      console.log('MEDIA UPLOAD SIMULATION (Cloudinary keys not set)');
      console.log('----------------------------------------------------');
      
      // Seed beautiful curated event photos based on keywords in filename
      const filename = file.name.toLowerCase();
      let mockUrl = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800'; // Default Wedding
      
      if (filename.includes('party') || filename.includes('birthday') || filename.includes('celebration')) {
        mockUrl = 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=800'; // Party
      } else if (filename.includes('corporate') || filename.includes('meeting')) {
        mockUrl = 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800'; // Corporate
      } else if (filename.includes('sport') || filename.includes('arena') || filename.includes('stadium')) {
        mockUrl = 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800'; // Sports
      }

      return NextResponse.json({
        success: true,
        message: 'Mock file upload simulated successfully.',
        url: mockUrl
      });
    }

    // Convert file to memory stream buffer for serverless compatibility (avoids read-only disk errors)
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Stream buffer straight to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: 'aurelian_luxury_events' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      ).end(buffer);
    });

    return NextResponse.json({
      success: true,
      message: 'Media uploaded successfully to Cloudinary.',
      url: uploadResult.secure_url
    });
  } catch (error) {
    console.error('Upload API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error during media upload.' },
      { status: 500 }
    );
  }
}

