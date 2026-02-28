'use client';

import React from 'react';
import PageHeader from '@/components/PageHeader';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const locations = [
  {
    city: 'Toledo',
    address: '123 Care Street, Suite 100, Toledo, OH 43604',
    phone: '(419) 555-0123',
    email: 'toledo@reliancecaresolutions.com',
    hours: '24/7 Support Available',
    main: true
  },
  {
    city: 'Maumee',
    address: '456 Support Way, Maumee, OH 43537',
    phone: '(419) 555-0124',
    email: 'maumee@reliancecaresolutions.com',
    hours: 'Mon-Fri: 8am - 5pm'
  },
  {
    city: 'Perrysburg',
    address: '789 Community Blvd, Perrysburg, OH 43551',
    phone: '(419) 555-0125',
    email: 'perrysburg@reliancecaresolutions.com',
    hours: 'Mon-Fri: 8am - 5pm'
  }
];

const counties = [
  'Lucas County',
  'Wood County',
  'Fulton County',
  'Ottawa County',
  'Sandusky County',
  'Henry County',
  'Hancock County',
  'Defiance County'
];

export default function LocationsPage() {
  return (
    <div>
      <PageHeader 
        title="Our Locations & Service Areas" 
        subtitle="Serving families and individuals across Northwest Ohio with multiple convenient locations and wide service coverage."
        image="https://picsum.photos/seed/location/1920/600"
      />

      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {locations.map((loc, idx) => (
              <div key={idx} className={`p-10 rounded-3xl border ${loc.main ? 'border-primary bg-primary/5 shadow-lg' : 'border-slate-100 bg-slate-50'} flex flex-col`}>
                {loc.main && <span className="text-primary font-bold text-xs uppercase tracking-widest mb-4 block">Main Office</span>}
                <h3 className="text-2xl font-bold text-slate-900 mb-6">{loc.city} Office</h3>
                <div className="space-y-6 flex-grow">
                  <div className="flex gap-4">
                    <MapPin className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-slate-600">{loc.address}</span>
                  </div>
                  <div className="flex gap-4">
                    <Phone className="w-5 h-5 text-primary shrink-0" />
                    <a href={`tel:${loc.phone}`} className="text-slate-900 font-bold hover:text-primary transition-colors">{loc.phone}</a>
                  </div>
                  <div className="flex gap-4">
                    <Mail className="w-5 h-5 text-primary shrink-0" />
                    <a href={`mailto:${loc.email}`} className="text-slate-600 hover:text-primary transition-colors">{loc.email}</a>
                  </div>
                  <div className="flex gap-4">
                    <Clock className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-slate-600">{loc.hours}</span>
                  </div>
                </div>
                <Link href="/contact" className="mt-10 btn-primary w-full text-sm">
                  Contact This Office
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 text-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">Counties We Serve</h2>
              <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                Reliance Care Solutions provides home care and support services to residents in the following Northwest Ohio counties. If you are unsure if we cover your area, please give us a call!
              </p>
              <div className="grid grid-cols-2 gap-6">
                {counties.map((county) => (
                  <div key={county} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-lg font-medium">{county}</span>
                  </div>
                ))}
              </div>
              <div className="mt-12 p-8 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-white/80 italic">
                  &quot;Don&apos;t see your county listed? We are constantly expanding our service area. Contact us to see if we can provide support in your community.&quot;
                </p>
              </div>
            </div>
            <div className="relative bg-slate-800 rounded-3xl overflow-hidden aspect-square flex items-center justify-center p-12 border border-white/10 shadow-2xl">
              {/* Map Placeholder */}
              <div className="text-center">
                <MapPin className="w-20 h-20 text-primary mx-auto mb-6 animate-bounce" />
                <h3 className="text-2xl font-bold mb-4">Interactive Service Map</h3>
                <p className="text-slate-400">Our team is active across Northwest Ohio, providing care where it&apos;s needed most.</p>
              </div>
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <Image 
                  src="https://picsum.photos/seed/map/800/800" 
                  alt="Map Background" 
                  fill 
                  className="object-cover grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="section-padding text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Ready to Get Started?</h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
            Whether you need home care, youth programs, or respite services, our team is ready to help.
          </p>
          <Link href="/intake" className="btn-secondary px-12 py-4 text-lg">
            Start Intake Process <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
