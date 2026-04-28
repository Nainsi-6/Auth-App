'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/app/AuthContext';
import Link from 'next/link';

export default function HomePage() {
  const { user, isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [loading, isAuthenticated, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -top-48 -right-48"></div>
        <div className="absolute w-96 h-96 bg-slate-700/10 rounded-full blur-3xl -bottom-48 -left-48"></div>
      </div>

      {/* Navigation */}
      <nav className="relative border-b border-slate-800/50 backdrop-blur-md bg-slate-900/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-white">Auth</div>
          <div className="flex gap-4">
            {!loading && !isAuthenticated && (
              <>
                <Link href="/auth/login">
                  <Button variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800">
                    Sign in
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">Sign up</Button>
                </Link>
              </>
            )}
            {!loading && isAuthenticated && (
              <Link href="/dashboard">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">Dashboard</Button>
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance">
              Secure Authentication
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                Made Simple
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 text-balance max-w-2xl mx-auto">
              A modern full-stack authentication system built with Next.js, Express, and MongoDB. Sign up, login, and manage your profile with ease.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/auth/signup">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg h-auto">
                Get Started
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button
                variant="outline"
                className="border-slate-700 text-slate-200 hover:bg-slate-800 px-8 py-3 text-lg h-auto"
              >
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 sm:mt-32">
          <div className="border border-slate-800 rounded-lg bg-slate-900/40 backdrop-blur-sm p-6 hover:border-slate-700 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-blue-600/20 flex items-center justify-center mb-4">
              <span className="text-2xl">🔐</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Secure</h3>
            <p className="text-slate-400 text-sm">JWT tokens with httpOnly cookies for maximum security</p>
          </div>

          <div className="border border-slate-800 rounded-lg bg-slate-900/40 backdrop-blur-sm p-6 hover:border-slate-700 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-blue-600/20 flex items-center justify-center mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Fast</h3>
            <p className="text-slate-400 text-sm">Lightning-fast API with optimized database queries</p>
          </div>

          <div className="border border-slate-800 rounded-lg bg-slate-900/40 backdrop-blur-sm p-6 hover:border-slate-700 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-blue-600/20 flex items-center justify-center mb-4">
              <span className="text-2xl">🛠️</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Easy to Use</h3>
            <p className="text-slate-400 text-sm">Clean UI for managing profiles and account settings</p>
          </div>
        </div>
      </main>
    </div>
  );
}
