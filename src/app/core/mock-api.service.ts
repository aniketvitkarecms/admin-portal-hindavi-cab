import { Injectable, signal } from '@angular/core';
export interface Property {
  id: number;
  title: string;
  type: string;
  purpose: string;
  city: string;
  location: string;
  price: number;
  area: string;
  status: string;
  featured: boolean;
  rera: string;
  amenities: string[];
  description: string;
  mapUrl: string;
  images: string[];
  floorPlan: string;
}
export interface Lead {
  id: number;
  name: string;
  phone: string;
  email: string;
  property: string;
  source: string;
  status: string;
  date: string;
}
const PROPERTIES: Property[] = [
  {
    id: 101,
    title: 'Riverstone Heights',
    type: 'Flat',
    purpose: 'Buy',
    city: 'Pune',
    location: 'Baner, Pune',
    price: 8950000,
    area: '1240 sq.ft.',
    status: 'Published',
    featured: true,
    rera: 'P52100049218',
    amenities: ['Pool', 'Gym', 'Parking'],
    description: 'Premium 2 BHK with a garden view.',
    mapUrl: 'https://maps.google.com/?q=Baner+Pune',
    images: [],
    floorPlan: '',
  },
  {
    id: 102,
    title: 'Palm Grove Villas',
    type: 'Villa',
    purpose: 'Buy',
    city: 'Solapur',
    location: 'Hotgi Road, Solapur',
    price: 14500000,
    area: '2600 sq.ft.',
    status: 'Published',
    featured: true,
    rera: 'P52600033114',
    amenities: ['Garden', 'Security'],
    description: 'Private villa community.',
    mapUrl: '',
    images: [],
    floorPlan: '',
  },
  {
    id: 103,
    title: 'Orion Business Hub',
    type: 'Commercial',
    purpose: 'Commercial',
    city: 'Mumbai',
    location: 'Andheri East, Mumbai',
    price: 22000000,
    area: '1800 sq.ft.',
    status: 'Draft',
    featured: false,
    rera: 'P51800044730',
    amenities: ['Parking', 'Lift'],
    description: 'Grade A office spaces.',
    mapUrl: '',
    images: [],
    floorPlan: '',
  },
  {
    id: 104,
    title: 'Green Acres Plot',
    type: 'Plot',
    purpose: 'Plot',
    city: 'Pune',
    location: 'Wagholi, Pune',
    price: 4200000,
    area: '2100 sq.ft.',
    status: 'Published',
    featured: false,
    rera: 'P52100051009',
    amenities: ['Road', 'Water'],
    description: 'NA residential plots.',
    mapUrl: '',
    images: [],
    floorPlan: '',
  },
  {
    id: 105,
    title: 'Urban Nest',
    type: 'Flat',
    purpose: 'Rent',
    city: 'Pune',
    location: 'Kharadi, Pune',
    price: 38000,
    area: '980 sq.ft.',
    status: 'Published',
    featured: false,
    rera: '',
    amenities: ['Gym', 'Security'],
    description: 'Furnished 2 BHK for rent.',
    mapUrl: '',
    images: [],
    floorPlan: '',
  },
];
@Injectable({ providedIn: 'root' })
export class MockApiService {
  properties = signal<Property[]>(PROPERTIES);
  leads = signal<Lead[]>([
    {
      id: 1,
      name: 'Priya Shah',
      phone: '9876543210',
      email: 'priya@email.com',
      property: 'Riverstone Heights',
      source: 'Website',
      status: 'New',
      date: '2026-07-26',
    },
    {
      id: 2,
      name: 'Rahul Jadhav',
      phone: '9822334455',
      email: 'rahul@email.com',
      property: 'Palm Grove Villas',
      source: 'WhatsApp',
      status: 'Contacted',
      date: '2026-07-25',
    },
    {
      id: 3,
      name: 'Neha Rao',
      phone: '9988776655',
      email: 'neha@email.com',
      property: 'Orion Business Hub',
      source: 'Site visit',
      status: 'Qualified',
      date: '2026-07-24',
    },
  ]);
  saveProperty(value: Property) {
    const list = this.properties();
    const found = list.some((p) => p.id === value.id);
    this.properties.set(
      found
        ? list.map((p) => (p.id === value.id ? value : p))
        : [{ ...value, id: Math.max(...list.map((p) => p.id)) + 1 }, ...list],
    );
  }
  deleteProperty(id: number) {
    this.properties.update((list) => list.filter((p) => p.id !== id));
  }
  getProperty(id: number) {
    return this.properties().find((p) => p.id === id);
  }
}
