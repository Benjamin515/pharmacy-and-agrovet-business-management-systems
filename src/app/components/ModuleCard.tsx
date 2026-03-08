import { Module } from "../data/pharmacyModules";
import * as Icons from "lucide-react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface ModuleCardProps {
  module: Module;
  color: "blue" | "green";
}

export function ModuleCard({ module, color }: ModuleCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const IconComponent = (Icons as any)[module.icon] || Icons.Box;

  const colorStyles = {
    blue: {
      headerBg: isExpanded ? "bg-blue-50" : "bg-white hover:bg-gray-50",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      bulletColor: "bg-blue-500",
    },
    green: {
      headerBg: isExpanded ? "bg-green-50" : "bg-white hover:bg-gray-50",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      bulletColor: "bg-green-500",
    },
  };

  const styles = colorStyles[color];

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      {/* Module Header */}
      <div
        className={`p-6 cursor-pointer transition-colors ${styles.headerBg}`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4 flex-1">
            <div
              className={`w-12 h-12 ${styles.iconBg} rounded-lg flex items-center justify-center flex-shrink-0`}
            >
              <IconComponent className={`w-6 h-6 ${styles.iconColor}`} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {module.name}
              </h3>
              <p className="text-gray-600 text-sm">{module.description}</p>
            </div>
          </div>
          <button
            className={`ml-4 flex-shrink-0 transition-transform ${
              isExpanded ? "rotate-180" : ""
            }`}
          >
            <ChevronDown className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Module Features (Expandable) */}
      {isExpanded && (
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="space-y-6">
            {module.features.map((feature, idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 shadow-sm">
                <div className="mb-3">
                  <h4 className="font-semibold text-gray-900 text-lg mb-1">
                    {feature.name}
                  </h4>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
                {feature.subFeatures && feature.subFeatures.length > 0 && (
                  <ul className="space-y-2">
                    {feature.subFeatures.map((subFeature, subIdx) => (
                      <li
                        key={subIdx}
                        className="flex items-start gap-2 text-gray-700 text-sm"
                      >
                        <span
                          className={`inline-block w-1.5 h-1.5 rounded-full ${styles.bulletColor} mt-1.5 flex-shrink-0`}
                        ></span>
                        <span>{subFeature}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
