import { db } from './firebase';
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  getCountFromServer,
} from 'firebase/firestore';
import { FirmInfo, Service, TeamMember, Testimonial } from '@/types';

// ─── FIRM ────────────────────────────────────────────
export async function getFirmInfo(): Promise<FirmInfo | null> {
  const snap = await getDoc(doc(db, 'firm', 'info'));
  return snap.exists() ? (snap.data() as FirmInfo) : null;
}

export async function updateFirmInfo(data: Partial<FirmInfo>) {
  await setDoc(doc(db, 'firm', 'info'), data, { merge: true });
}

// ─── SERVICES ────────────────────────────────────────
export async function getServices(): Promise<Service[]> {
  const q = query(collection(db, 'services'), orderBy('sortOrder', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Service));
}

export async function getAvailableServices(): Promise<Service[]> {
  const q = query(
    collection(db, 'services'),
    where('isAvailable', '==', true),
    orderBy('sortOrder', 'asc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Service));
}

export async function addService(data: Omit<Service, 'id'>) {
  return addDoc(collection(db, 'services'), { ...data, createdAt: new Date() });
}

export async function updateService(id: string, data: Partial<Service>) {
  await updateDoc(doc(db, 'services', id), data);
}

export async function deleteService(id: string) {
  await deleteDoc(doc(db, 'services', id));
}

// ─── TEAM ────────────────────────────────────────────
export async function getTeam(): Promise<TeamMember[]> {
  const q = query(collection(db, 'team'), orderBy('sortOrder', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as TeamMember));
}

export async function getVisibleTeam(): Promise<TeamMember[]> {
  const q = query(
    collection(db, 'team'),
    where('isVisible', '==', true),
    orderBy('sortOrder', 'asc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as TeamMember));
}

export async function addTeamMember(data: Omit<TeamMember, 'id'>) {
  return addDoc(collection(db, 'team'), { ...data, createdAt: new Date() });
}

export async function updateTeamMember(id: string, data: Partial<TeamMember>) {
  await updateDoc(doc(db, 'team', id), data);
}

export async function deleteTeamMember(id: string) {
  await deleteDoc(doc(db, 'team', id));
}

// ─── TESTIMONIALS ────────────────────────────────────
export async function getTestimonials(): Promise<Testimonial[]> {
  const snap = await getDocs(collection(db, 'testimonials'));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Testimonial));
}

export async function getVisibleTestimonials(): Promise<Testimonial[]> {
  const q = query(collection(db, 'testimonials'), where('isVisible', '==', true));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Testimonial));
}

export async function addTestimonial(data: Omit<Testimonial, 'id'>) {
  return addDoc(collection(db, 'testimonials'), { ...data, createdAt: new Date() });
}

export async function updateTestimonial(id: string, data: Partial<Testimonial>) {
  await updateDoc(doc(db, 'testimonials', id), data);
}

export async function deleteTestimonial(id: string) {
  await deleteDoc(doc(db, 'testimonials', id));
}

// ─── COUNTS ──────────────────────────────────────────
export async function getCollectionCount(col: string): Promise<number> {
  const snap = await getCountFromServer(collection(db, col));
  return snap.data().count;
}
