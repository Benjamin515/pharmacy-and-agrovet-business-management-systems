import { useState } from "react";
import { Building2, Search, ChevronRight } from "lucide-react";
import { pharmacyModules } from "../data/pharmacyModules";
import { ModuleCard } from "./ModuleCard";
import { ExportButtons } from "./ExportButtons";

export function PharmacySystem() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandAll, setExpandAll] = useState(false);

  const filteredModules = pharmacyModules.filter((module) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      module.name.toLowerCase().includes(searchLower) ||
      module.description.toLowerCase().includes(searchLower) ||
      module.features.some(
        (f) =>
          f.name.toLowerCase().includes(searchLower) ||
          f.description.toLowerCase().includes(searchLower) ||
          f.subFeatures?.some((sf) => sf.toLowerCase().includes(searchLower))
      )
    );
  });

  const totalFeatures = pharmacyModules.reduce(
    (acc, module) => acc + module.features.length,
    0
  );

  const totalSubFeatures = pharmacyModules.reduce(
    (acc, module) =>
      acc +
      module.features.reduce(
        (sum, feature) => sum + (feature.subFeatures?.length || 0),
        0
      ),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Pharmacy Management System
              </h1>
              <p className="text-blue-100">
                Comprehensive solution for pharmacy and chemist businesses in Kenya
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl font-bold mb-1">{pharmacyModules.length}</div>
              <div className="text-blue-100 text-sm">Core Modules</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl font-bold mb-1">{totalFeatures}</div>
              <div className="text-blue-100 text-sm">Major Features</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl font-bold mb-1">{totalSubFeatures}</div>
              <div className="text-blue-100 text-sm">Detailed Capabilities</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filters */}
        <div className="mb-8 bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center mb-4">
            <div className="flex-1 relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search modules, features, or capabilities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setExpandAll(!expandAll)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              {expandAll ? "Collapse All" : "Expand All"}
            </button>
          </div>
          <div className="flex justify-end">
            <ExportButtons
              systemName="Pharmacy Management System"
              modules={pharmacyModules}
              color="blue"
            />
          </div>
          {searchTerm && (
            <div className="mt-4 text-sm text-gray-600">
              Found {filteredModules.length} module(s) matching "{searchTerm}"
            </div>
          )}
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-sm text-gray-600">
          <span>Home</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-blue-600 font-medium">Pharmacy System</span>
        </div>

        {/* Modules Grid */}
        <div className="space-y-6">
          {filteredModules.map((module) => (
            <ModuleCard key={module.id} module={module} color="blue" />
          ))}
        </div>

        {filteredModules.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No modules found
            </h3>
            <p className="text-gray-600">
              Try adjusting your search terms or filters
            </p>
          </div>
        )}

        {/* Additional Info */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            Kenya-Specific Compliance
          </h3>
          <p className="text-blue-800 mb-4">
            This system is specifically designed to meet Kenyan regulatory
            requirements including:
          </p>
          <ul className="space-y-2 text-blue-800">
            <li className="flex items-start gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0"></span>
              <span>
                Pharmacy and Poisons Board (PPB) licensing and compliance
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0"></span>
              <span>
                Kenya Revenue Authority (KRA) TIMS/eTIMS integration for tax
                compliance
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0"></span>
              <span>MPesa payment integration for local payment methods</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0"></span>
              <span>
                Controlled substances register as per Kenyan regulations
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}