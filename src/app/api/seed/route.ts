import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, doc, setDoc, getDocs, addDoc } from 'firebase/firestore';
import { DEFAULT_FIRM, DEFAULT_SERVICES, DEFAULT_TEAM, DEFAULT_TESTIMONIALS } from '@/types';

export async function POST() {
  try {
    const results: Record<string, string> = {};

    // Seed firm info
    const firmSnap = await getDocs(collection(db, 'firm'));
    if (firmSnap.empty) {
      await setDoc(doc(db, 'firm', 'info'), { ...DEFAULT_FIRM, updatedAt: new Date() });
      results.firm = 'seeded';
    } else {
      results.firm = 'already exists';
    }

    // Seed services
    const servicesSnap = await getDocs(collection(db, 'services'));
    if (servicesSnap.empty) {
      for (const service of DEFAULT_SERVICES) {
        await addDoc(collection(db, 'services'), { ...service, createdAt: new Date() });
      }
      results.services = 'seeded';
    } else {
      results.services = 'already exists';
    }

    // Seed team
    const teamSnap = await getDocs(collection(db, 'team'));
    if (teamSnap.empty) {
      for (const member of DEFAULT_TEAM) {
        await addDoc(collection(db, 'team'), { ...member, createdAt: new Date() });
      }
      results.team = 'seeded';
    } else {
      results.team = 'already exists';
    }

    // Seed testimonials
    const testimonialsSnap = await getDocs(collection(db, 'testimonials'));
    if (testimonialsSnap.empty) {
      for (const testimonial of DEFAULT_TESTIMONIALS) {
        await addDoc(collection(db, 'testimonials'), { ...testimonial, createdAt: new Date() });
      }
      results.testimonials = 'seeded';
    } else {
      results.testimonials = 'already exists';
    }

    return NextResponse.json({ success: true, ...results });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
