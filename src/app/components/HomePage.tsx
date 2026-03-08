import { Link } from "react-router";
import {
  Building2,
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  Shield,
  FileCheck,
  Truck,
  Leaf,
  ArrowRight,
  Check,
} from "lucide-react";
import { pharmacyModules } from "../data/pharmacyModules";
import { agrovetModules } from "../data/agrovetModules";
import { SystemSummary } from "./SystemSummary";

export function HomePage() {
  const coreFeatures = [
    "Business management and administration",
    "Operational workflows",
    "Inventory and stock management",
    "Sales and billing processes",
    "Point of Sales (POS)",
    "Supplier and procurement management",
    "Financial tracking and reporting",
    "Regulatory and compliance (Kenya)",
  ];

  const architectureFeatures = [
    "Single-branch support",
    "Multi-branch support",
    "Add branches later",
    "Branch-specific operations",
    "Branch-specific reporting",
  ];

  const securityFeatures = [
    "Role-based access control",
    "User roles (owner, manager, cashier, etc.)",
    "Permissions management",
    "Activity tracking and audit logs",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Business Management Systems for Kenya
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Comprehensive, feature-rich management systems designed specifically for
          Pharmacy (Chemist) and Agrovet businesses operating in Kenya
        </p>
      </div>

      {/* System Cards */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {/* Pharmacy Card */}
        <Link
          to="/pharmacy"
          className="block bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8 border-2 border-transparent hover:border-blue-500"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              Pharmacy Management System
            </h2>
          </div>
          <p className="text-gray-600 mb-4">
            Complete management solution for pharmacy and chemist businesses,
            including prescription management, controlled substances tracking, and
            PPB compliance.
          </p>
          <div className="flex items-center text-blue-600 font-medium">
            Explore Pharmacy System
            <ArrowRight className="w-5 h-5 ml-2" />
          </div>
        </Link>

        {/* Agrovet Card */}
        <Link
          to="/agrovet"
          className="block bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8 border-2 border-transparent hover:border-green-500"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Leaf className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              Agrovet Management System
            </h2>
          </div>
          <p className="text-gray-600 mb-4">
            Specialized solution for agrovet businesses, covering animal health
            products, feeds, equipment, farmer management, and veterinary advisory
            services.
          </p>
          <div className="flex items-center text-green-600 font-medium">
            Explore Agrovet System
            <ArrowRight className="w-5 h-5 ml-2" />
          </div>
        </Link>
      </div>

      {/* Core Business Areas */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Core Business Areas Supported
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {coreFeatures.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture & Security */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Architecture */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">
              Architecture Requirements
            </h3>
          </div>
          <div className="space-y-3">
            {architectureFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">
              Security & Access Control
            </h3>
          </div>
          <div className="space-y-3">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Module Overview */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-xl shadow-lg p-8 text-white mb-8">
        <h2 className="text-2xl font-bold mb-6">Comprehensive Module Coverage</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="flex flex-col items-center text-center">
            <Package className="w-12 h-12 mb-3 opacity-90" />
            <div className="font-medium">Inventory Management</div>
          </div>
          <div className="flex flex-col items-center text-center">
            <ShoppingCart className="w-12 h-12 mb-3 opacity-90" />
            <div className="font-medium">Sales & POS</div>
          </div>
          <div className="flex flex-col items-center text-center">
            <Truck className="w-12 h-12 mb-3 opacity-90" />
            <div className="font-medium">Procurement</div>
          </div>
          <div className="flex flex-col items-center text-center">
            <Users className="w-12 h-12 mb-3 opacity-90" />
            <div className="font-medium">Customer Management</div>
          </div>
          <div className="flex flex-col items-center text-center">
            <DollarSign className="w-12 h-12 mb-3 opacity-90" />
            <div className="font-medium">Financial Tracking</div>
          </div>
          <div className="flex flex-col items-center text-center">
            <FileCheck className="w-12 h-12 mb-3 opacity-90" />
            <div className="font-medium">Compliance</div>
          </div>
          <div className="flex flex-col items-center text-center">
            <Shield className="w-12 h-12 mb-3 opacity-90" />
            <div className="font-medium">User Security</div>
          </div>
          <div className="flex flex-col items-center text-center">
            <Building2 className="w-12 h-12 mb-3 opacity-90" />
            <div className="font-medium">Administration</div>
          </div>
        </div>
      </div>

      {/* System Comparison */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Detailed System Comparison
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <SystemSummary
            title="Pharmacy Management System"
            modules={pharmacyModules}
            color="blue"
          />
          <SystemSummary
            title="Agrovet Management System"
            modules={agrovetModules}
            color="green"
          />
        </div>
      </div>
    </div>
  );
}