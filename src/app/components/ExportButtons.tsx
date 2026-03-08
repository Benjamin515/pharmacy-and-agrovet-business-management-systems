import { Module } from "../data/pharmacyModules";
import { Download, Printer } from "lucide-react";

interface ExportButtonsProps {
  systemName: string;
  modules: Module[];
  color: "blue" | "green";
}

export function ExportButtons({
  systemName,
  modules,
  color,
}: ExportButtonsProps) {
  const handleExportJSON = () => {
    const data = {
      systemName,
      exportDate: new Date().toISOString(),
      modules,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${systemName.toLowerCase().replace(/\s+/g, "-")}-modules.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportText = () => {
    let text = `${systemName}\n`;
    text += `Export Date: ${new Date().toLocaleDateString()}\n`;
    text += `${"=".repeat(60)}\n\n`;

    modules.forEach((module, idx) => {
      text += `${idx + 1}. ${module.name}\n`;
      text += `   ${module.description}\n\n`;

      module.features.forEach((feature, fIdx) => {
        text += `   ${idx + 1}.${fIdx + 1} ${feature.name}\n`;
        text += `       ${feature.description}\n`;

        if (feature.subFeatures && feature.subFeatures.length > 0) {
          feature.subFeatures.forEach((subFeature) => {
            text += `       • ${subFeature}\n`;
          });
        }
        text += `\n`;
      });
      text += `\n`;
    });

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${systemName.toLowerCase().replace(/\s+/g, "-")}-modules.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const buttonClass =
    color === "blue"
      ? "bg-blue-600 hover:bg-blue-700 text-white"
      : "bg-green-600 hover:bg-green-700 text-white";

  return (
    <div className="flex gap-3 print:hidden">
      <button
        onClick={handleExportJSON}
        className={`${buttonClass} px-4 py-2 rounded-lg flex items-center gap-2 transition-colors`}
      >
        <Download className="w-4 h-4" />
        Export JSON
      </button>
      <button
        onClick={handleExportText}
        className={`${buttonClass} px-4 py-2 rounded-lg flex items-center gap-2 transition-colors`}
      >
        <Download className="w-4 h-4" />
        Export Text
      </button>
      <button
        onClick={handlePrint}
        className={`${buttonClass} px-4 py-2 rounded-lg flex items-center gap-2 transition-colors`}
      >
        <Printer className="w-4 h-4" />
        Print
      </button>
    </div>
  );
}
