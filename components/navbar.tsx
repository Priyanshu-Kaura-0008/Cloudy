'use client'

import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { CloudIcon } from 'lucide-react'
import { motion } from 'framer-motion'

export function Navbar() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glassmorphism sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center">
              <CloudIcon className="h-8 w-8 text-blue-400 mr-2" />
              <span className="text-xl font-bold text-gradient">CloudMonitor</span>
            </Link>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#solutions">Solutions</NavLink>
            <NavLink href="/dashboard">Dashboard</NavLink>
            <NavLink href="#pricing">Pricing</NavLink>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            <Button asChild variant="ghost" className="text-white hover:text-blue-400 transition-colors duration-300">
              <Link href="#get-started">Get Started</Link>
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-300 hover:text-blue-400 transition-colors duration-300">
      {children}
    </Link>
  )
}

