import { Module } from "../data/pharmacyModules";

interface SystemSummaryProps {
  title: string;
  modules: Module[];
  color: "blue" | "green";
}

export function SystemSummary({ title, modules, color }: SystemSummaryProps) {
  const totalFeatures = modules.reduce(
    (acc, module) => acc + module.features.length,
    0
  );

  const totalSubFeatures = modules.reduce(
    (acc, module) =>
      acc +
      module.features.reduce(
        (sum, feature) => sum + (feature.subFeatures?.length || 0),
        0
      ),
    0
  );

  const borderColor = color === "blue" ? "border-blue-200" : "border-green-200";
  const bgColor = color === "blue" ? "bg-blue-50" : "bg-green-50";
  const textColor = color === "blue" ? "text-blue-900" : "text-green-900";
  const accentColor = color === "blue" ? "bg-blue-600" : "bg-green-600";

  return (
    <div className={`${bgColor} ${borderColor} border rounded-lg p-6`}>
      <h3 className={`text-xl font-bold ${textColor} mb-4`}>{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="bg-white rounded-lg p-4">
          <div className="text-2xl font-bold text-gray-900">{modules.length}</div>
          <div className="text-sm text-gray-600">Core Modules</div>
        </div>
        <div className="bg-white rounded-lg p-4">
          <div className="text-2xl font-bold text-gray-900">{totalFeatures}</div>
          <div className="text-sm text-gray-600">Major Features</div>
        </div>
        <div className="bg-white rounded-lg p-4">
          <div className="text-2xl font-bold text-gray-900">{totalSubFeatures}</div>
          <div className="text-sm text-gray-600">Detailed Capabilities</div>
        </div>
      </div>
      <div className={textColor}>
        <h4 className="font-semibold mb-2">Module Overview:</h4>
        <ul className="space-y-1 text-sm">
          {modules.map((module, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span
                className={`inline-block w-1.5 h-1.5 rounded-full ${accentColor} mt-1.5 flex-shrink-0`}
              ></span>
              <span>{module.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
