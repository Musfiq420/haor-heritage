'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { FiUser, FiLogIn, FiArrowLeft } from 'react-icons/fi';

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  if (isAuthenticated) {
    if (typeof window !== 'undefined') router.replace('/profile');
    return null;
  }

  function onSubmit(e) {
    e.preventDefault();
    login({ name, email });
    router.push('/profile');
  }

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8 px-4">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
          <FiLogIn className="h-6 w-6 text-primary" />
        </div>
        <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-foreground">
          স্বাগত ফিরেছিন
        </h2>
        <p className="mt-2 text-center text-sm text-muted">
          অ্যাকাউন্ট অ্যাক্সেস করতে আপনার বিস্তারিত প্রদান করুন
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-surface py-8 px-4 shadow-lg sm:rounded-2xl sm:px-10 border border-border">
          <form className="space-y-6" onSubmit={onSubmit}>
            
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium leading-6 text-foreground">
                পুরো নাম
              </label>
              <div className="mt-2 relative rounded-md shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <FiUser className="h-4 w-4 text-muted" aria-hidden="true" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="আপনার নাম"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full rounded-lg border-0 py-2.5 pl-10 text-foreground ring-1 ring-inset ring-border placeholder:text-muted focus:ring-2 focus:ring-inset focus:ring-primary bg-background sm:text-sm sm:leading-6 transition-shadow"
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium leading-6 text-foreground">
                ইমেইল ঠিকানা
              </label>
              <div className="mt-2 relative rounded-md shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  {/* Simple icon for email */}
                  <span className="h-4 w-4 text-muted border-2 border-muted rounded-full"></span> 
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full rounded-lg border-0 py-2.5 pl-10 text-foreground ring-1 ring-inset ring-border placeholder:text-muted focus:ring-2 focus:ring-inset focus:ring-primary bg-background sm:text-sm sm:leading-6 transition-shadow"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-lg bg-primary px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-200 hover:shadow-md"
              >
                লগ ইন করুন
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-surface px-2 text-muted">অথবা শপিং চালিয়ে যান</span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link 
                href="/store" 
                className="flex items-center justify-center gap-2 font-medium text-muted hover:text-primary transition-colors"
              >
                <FiArrowLeft className="h-4 w-4" />
                বাজারে ফিরে যান
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}