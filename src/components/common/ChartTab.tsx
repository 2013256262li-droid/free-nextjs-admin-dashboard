import React, { useState } from "react";

interface ChartTabProps {
  onTabChange?: (tab: "monthly" | "quarterly" | "annually") => void;
  defaultTab?: "monthly" | "quarterly" | "annually";
}

const ChartTab: React.FC<ChartTabProps> = ({
  onTabChange,
  defaultTab = "monthly",
}) => {
  const [selected, setSelected] = useState<
    "monthly" | "quarterly" | "annually"
  >(defaultTab);

  const tabs = [
    { key: "monthly" as const, label: "月度" },
    { key: "quarterly" as const, label: "季度" },
    { key: "annually" as const, label: "年度" },
  ];

  const handleTabChange = (tab: "monthly" | "quarterly" | "annually") => {
    setSelected(tab);
    onTabChange?.(tab);
  };

  const getButtonClass = (tab: "monthly" | "quarterly" | "annually") =>
    selected === tab
      ? "shadow-theme-xs text-gray-900 dark:text-white bg-white dark:bg-gray-800"
      : "text-gray-500 dark:text-gray-400";

  return (
    <div className="flex items-center gap-0.5 rounded-lg bg-gray-100 p-0.5 dark:bg-gray-900">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => handleTabChange(tab.key)}
          className={`px-3 py-2 font-medium w-full rounded-md text-theme-sm hover:text-gray-900 dark:hover:text-white transition-colors ${getButtonClass(
            tab.key
          )}`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default ChartTab;
