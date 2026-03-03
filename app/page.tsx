'use client'

import { useEffect, useState } from 'react'
import { LoginForm } from '@/components/auth/login-form'
import { ThemeToggle } from '@/components/shared/theme-toggle'
import { Shield, Zap, Lock } from 'lucide-react'

export default function LoginPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col lg:flex-row">
      {/* Theme toggle */}
      <div className="absolute top-6 right-6 z-10">
        <ThemeToggle />
      </div>

      {/* Left Section - Branding (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-black dark:via-gray-950 dark:to-black text-white flex-col justify-between p-12">
        {/* Logo */}
        <div>
          <div className="text-4xl font-bold tracking-tight text-primary">aps</div>
        </div>

        {/* Main content */}
        <div className="space-y-8">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-4 text-balance">
              Expert level Cybersecurity in hours not weeks.
            </h1>
            <p className="text-lg text-gray-400">
              Comprehensive vulnerability management and security testing powered by advanced AI agents.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-wide">What&apos;s included</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-300">Advanced vulnerability detection and classification</span>
              </div>
              <div className="flex items-start gap-3">
                <Zap className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-300">Real-time security assessments with automated reporting</span>
              </div>
              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-300">Enterprise-grade security with compliance support</span>
              </div>
            </div>
          </div>

          {/* Trustpilot */}
          <div className="pt-4 border-t border-gray-700">
            <p className="text-sm text-gray-400">
              <span className="font-semibold text-white">Rated 4.5/5.0</span> on Trustpilot (100k+ reviews)
            </p>
          </div>
        </div>
      </div>

      {/* Right Section - Form */}
      <div className="flex flex-1 flex-col items-center justify-center p-6 lg:p-12">
        {/* Mobile branding */}
        <div className="lg:hidden mb-8 text-center">
          <div className="text-3xl font-bold text-primary mb-2">aps</div>
          <h2 className="text-2xl font-bold text-foreground">Get Started</h2>
        </div>

        {/* Form Card */}
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-foreground mb-2">Sign up</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Already have an account?{' '}
              <a href="#" className="text-primary hover:underline font-medium">
                Log in
              </a>
            </p>

            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  )
}
