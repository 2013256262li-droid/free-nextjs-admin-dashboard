"use client";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { MoreDotIcon } from "@/icons";
import { DropdownItem } from "../ui/dropdown/DropdownItem";
import { useState } from "react";
import { Dropdown } from "../ui/dropdown/Dropdown";
import ChartTab from "../common/ChartTab";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

type TimePeriod = "monthly" | "quarterly" | "annually";

interface ChartData {
  categories: string[];
  sales: number[];
  revenue: number[];
}

const chartDataByPeriod: Record<TimePeriod, ChartData> = {
  monthly: {
    categories: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    sales: [168, 385, 201, 298, 187, 195, 291, 310, 215, 390, 420, 512],
    revenue: [45000, 98000, 52000, 78000, 48000, 51000, 76000, 82000, 56000, 102000, 115000, 145000],
  },
  quarterly: {
    categories: ["Q1", "Q2", "Q3", "Q4"],
    sales: [754, 680, 816, 1322],
    revenue: [195000, 177000, 214000, 362000],
  },
  annually: {
    categories: ["2021", "2022", "2023", "2024"],
    sales: [3200, 4500, 5800, 7500],
    revenue: [850000, 1250000, 1680000, 2250000],
  },
};

export default function MonthlySalesChart() {
  const [isOpen, setIsOpen] = useState(false);
  const [period, setPeriod] = useState<TimePeriod>("monthly");

  const currentData = chartDataByPeriod[period];

  function toggleDropdown() {
    setIsOpen(!isOpen);
  }

  function closeDropdown() {
    setIsOpen(false);
  }

  const options: ApexOptions = {
    colors: ["#465fff", "#9CB9FF"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "bar",
      height: 320,
      toolbar: {
        show: false,
      },
      stacked: false,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "45%",
        borderRadius: 5,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    xaxis: {
      categories: currentData.categories,
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "left",
      fontFamily: "Outfit",
      markers: {
        radius: 4,
      },
    },
    yaxis: [
      {
        title: {
          text: "订单数",
          style: {
            fontSize: "12px",
            fontWeight: 500,
          },
        },
        labels: {
          formatter: (val: number) => val.toLocaleString(),
        },
      },
      {
        opposite: true,
        title: {
          text: "收入 (¥)",
          style: {
            fontSize: "12px",
            fontWeight: 500,
          },
        },
        labels: {
          formatter: (val: number) => {
            if (val >= 10000) {
              return `¥${(val / 10000).toFixed(0)}万`;
            }
            return `¥${val}`;
          },
        },
      },
    ],
    grid: {
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    fill: {
      opacity: 1,
    },
    tooltip: {
      shared: true,
      intersect: false,
      x: {
        show: true,
      },
      y: {
        formatter: (val: number, { seriesIndex }: { seriesIndex: number }) => {
          if (seriesIndex === 0) {
            return `${val.toLocaleString()} 单`;
          }
          if (val >= 10000) {
            return `¥${(val / 10000).toFixed(1)}万`;
          }
          return `¥${val.toLocaleString()}`;
        },
      },
    },
  };

  const series = [
    {
      name: "订单数",
      data: currentData.sales,
    },
    {
      name: "收入",
      data: currentData.revenue,
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="flex flex-col gap-4 mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            销售趋势分析
          </h3>
          <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
            追踪订单量与收入的变化趋势
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ChartTab onTabChange={(tab) => setPeriod(tab as TimePeriod)} />
          
          <div className="relative inline-block">
            <button onClick={toggleDropdown} className="dropdown-toggle">
              <MoreDotIcon className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-300" />
            </button>
            <Dropdown
              isOpen={isOpen}
              onClose={closeDropdown}
              className="w-40 p-2"
            >
              <DropdownItem
                onItemClick={closeDropdown}
                className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
              >
                查看详情
              </DropdownItem>
              <DropdownItem
                onItemClick={closeDropdown}
                className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
              >
                导出图表
              </DropdownItem>
            </Dropdown>
          </div>
        </div>
      </div>

      {/* 快速概览数据 */}
      <div className="grid grid-cols-2 gap-4 mb-6 sm:grid-cols-4">
        <div className="bg-gray-50 dark:bg-white/[0.03] rounded-xl p-3">
          <p className="text-xs text-gray-500 dark:text-gray-400">本期订单</p>
          <p className="mt-1 text-lg font-bold text-gray-800 dark:text-white/90">
            {period === "monthly" ? "512" : period === "quarterly" ? "1,322" : "7,500"}
          </p>
          <p className="mt-1 text-xs text-success-500">+12.5% 环比</p>
        </div>
        <div className="bg-gray-50 dark:bg-white/[0.03] rounded-xl p-3">
          <p className="text-xs text-gray-500 dark:text-gray-400">本期收入</p>
          <p className="mt-1 text-lg font-bold text-gray-800 dark:text-white/90">
            {period === "monthly" ? "¥14.5万" : period === "quarterly" ? "¥36.2万" : "¥225万"}
          </p>
          <p className="mt-1 text-xs text-success-500">+18.3% 环比</p>
        </div>
        <div className="bg-gray-50 dark:bg-white/[0.03] rounded-xl p-3">
          <p className="text-xs text-gray-500 dark:text-gray-400">平均客单价</p>
          <p className="mt-1 text-lg font-bold text-gray-800 dark:text-white/90">
            ¥283
          </p>
          <p className="mt-1 text-xs text-success-500">+5.2% 环比</p>
        </div>
        <div className="bg-gray-50 dark:bg-white/[0.03] rounded-xl p-3">
          <p className="text-xs text-gray-500 dark:text-gray-400">同比增长</p>
          <p className="mt-1 text-lg font-bold text-gray-800 dark:text-white/90">
            +32.6%
          </p>
          <p className="mt-1 text-xs text-success-500">高于行业平均</p>
        </div>
      </div>

      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="min-w-[500px]">
          <ReactApexChart
            options={options}
            series={series}
            type="bar"
            height={320}
          />
        </div>
      </div>
    </div>
  );
}
