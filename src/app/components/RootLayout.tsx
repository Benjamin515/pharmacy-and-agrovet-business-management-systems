import { Outlet, Link, useLocation } from "react-router";
import { Building2, Leaf } from "lucide-react";

export function RootLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Building2 className="w-6 h-6 text-blue-600" />
                <Leaf className="w-6 h-6 text-green-600" />
              </div>
              <span className="font-bold text-xl text-gray-900">
                Business Management Systems
              </span>
            </Link>

            <nav className="flex gap-4">
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  location.pathname === "/"
                    ? "bg-blue-100 text-blue-700 font-medium"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                Overview
              </Link>
              <Link
                to="/pharmacy"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  location.pathname === "/pharmacy"
                    ? "bg-blue-100 text-blue-700 font-medium"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                Pharmacy System
              </Link>
              <Link
                to="/agrovet"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  location.pathname === "/agrovet"
                    ? "bg-green-100 text-green-700 font-medium"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                Agrovet System
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            Comprehensive Business Management Systems for Pharmacy and Agrovet Businesses in Kenya
          </p>
        </div>
      </footer>
    </div>
  );
}
