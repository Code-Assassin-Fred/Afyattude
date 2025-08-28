'use client';

import { useEffect } from 'react';
import { InlineWidget } from 'react-calendly';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function AppointmentPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return null; // Optionally render a loading spinner or nothing while redirecting
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-3xl font-bold text-slate-800 mb-6 text-center">
          Book an Appointment
        </h1>
        <p className="text-slate-600 mb-6 text-center">
          Schedule your 30-minute session with Fredrick.
        </p>

        {/* Calendly Embed */}
        <InlineWidget 
          url="https://calendly.com/fredjm40/" 
          styles={{ height: '700px' }}
        />
      </div>
    </div>
  );
}