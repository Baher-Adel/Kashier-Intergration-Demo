import { NextResponse } from 'next/server';
import { initiatePaymentSession } from '@/lib/kashier';

export async function GET() {
  try {
    const sessionUrl = await initiatePaymentSession();
    return NextResponse.json({ sessionUrl });
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
