import Link from "next/link"
import CartCounter from "./CartCounter" // IMPORT THE COUNTER HERE

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-teal-600 flex items-center justify-center font-bold text-white shadow-sm">
            M
          </div>
          <Link href="/" className="text-xl font-bold tracking-tight text-slate-900 hover:text-teal-600 transition">
            Medical<span className="text-teal-600">Marketplace</span>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="#" className="text-sm font-medium text-slate-600 hover:text-teal-600 transition">
            All Products
          </Link>
          <Link href="#" className="text-sm font-medium text-slate-600 hover:text-teal-600 transition">
            Dialysis Kits
          </Link>
          <Link href="#" className="text-sm font-medium text-slate-600 hover:text-teal-600 transition">
            Dialyzers
          </Link>
        </nav>

        {/* Status indicator & Cart Counter */}
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 border border-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Portal Connected
          </span>

          {/* DROP THE LIVE CART COUNTER HERE */}
          <CartCounter />
        </div>

      </div>
    </header>
  )
}