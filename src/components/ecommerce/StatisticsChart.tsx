"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import flatpickr from "flatpickr";
import ChartTab from "../common/ChartTab";
import { CalenderIcon, MoreDotIcon } from "../../icons";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

type TimePeriod = "monthly" | "quarterly" | "annually";

interface ChartData {
  categories: string[];
  sales: number[];
  revenue: number[];
  profit: number[];
}

const chartDataByPeriod: Record<TimePeriod, ChartData> = {
  monthly: {
    categories: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    sales: [180, 220, 195, 240, 215, 260, 230, 290, 255, 310, 280, 340],
    revenue: [45000, 58000, 49000, 62000, 54000, 68000, 59000, 76000, 65000, 82000, 72000, 95000],
    profit: [9000, 13000, 11000, 15500, 12000, 17000, 14750, 19000, 16250, 20500, 18000, 23750],
  },
  quarterly: {
    categories: ["Q1", "Q2", "Q3", "Q4"],
    sales: [595, 715, 775, 930],
    revenue: [152000, 184000, 200000, 249000],
    profit: [33000, 44500, 50000, 62250],
  },
  annually: {
    categories: ["2021", "2022", "2023", "2024"],
    sales: [2100, 2800, 3500, 4200],
    revenue: [520000, 720000, 980000, 1250000],
    profit: [104000, 151200, 220500, 312500],
  },
};

export default function StatisticsChart() {
  const datePickerRef = useRef<HTMLInputElement>(null);
  const [period, setPeriod] = useState<TimePeriod>("monthly");
  const [isOpen, setIsOpen] = useState(false);

  function toggleDropdown() {
    setIsOpen(!isOpen);
  }

  function closeDropdown() {
    setIsOpen(false);
  }

  useEffect(() => {
    if (!datePickerRef.current) return;

    const today = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 6);

    const fp = flatpickr(datePickerRef.current, {
      mode: "range",
      static: true,
      monthSelectorType: "static",
      dateFormat: "M d",
      defaultDate: [sevenDaysAgo, today],
      clickOpens: true,
      prevArrow:
        '<svg class="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 15L7.5 10L12.5 5" stroke="" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      nextArrow:
        '<svg class="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.5 15L12.5 10L7.5 5" stroke="" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    });

    return () => {
      if (!Array.isArray(fp)) {
        fp.destroy();
      }
    };
  }, []);

  const currentData = chartDataByPeriod[period];

  const options: ApexOptions = {
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "left",
      fontFamily: "Outfit",
      markers: {
        radius: 4,
      },
    },
    colors: ["#465FFF", "#9CB9FF", "#12B76A"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      height: 350,
      type: "line",
      toolbar: {
        show: false,
      },
    },
    stroke: {
      curve: "smooth",
      width: [3, 3, 3],
    },
    fill: {
      type: "gradient",
      gradient: {
        opacityFrom: 0.4,
        opacityTo: 0,
      },
    },
    markers: {
      size: 4,
      strokeColors: "#fff",
      strokeWidth: 2,
      hover: {
        size: 7,
      },
    },
    grid: {
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    tooltip: {
      shared: true,
      intersect: false,
      x: {
        format: "dd MMM yyyy",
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
    xaxis: {
      type: "category",
      categories: currentData.categories,
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      tooltip: {
        enabled: false,
      },
    },
    yaxis: {
      labels: {
        style: {
          fontSize: "12px",
          colors: ["#6B7280"],
        },
        formatter: (val: number) => {
          if (val >= 10000) {
            return `${(val / 10000).toFixed(0)}万`;
          }
          return val.toLocaleString();
        },
      },
      title: {
        text: "",
        style: {
          fontSize: "0px",
        },
      },
    },
  };

  const series = [
    {
      name: "订单量",
      data: currentData.sales,
    },
    {
      name: "收入",
      data: currentData.revenue,
    },
    {
      name: "利润",
      data: currentData.profit,
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-5 pb-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="flex flex-col gap-5 mb-6 sm:flex-row sm:justify-between">
        <div className="w-full">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            收入与利润分析
          </h3>
          <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
            追踪各期收入、利润及订单量的增长趋势
          </p>
        </div>
        <div className="flex items-center gap-3 sm:justify-end">
          <ChartTab onTabChange={(tab) => setPeriod(tab as TimePeriod)} />
          <div className="relative inline-flex items-center">
            <CalenderIcon className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:left-3 lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2 text-gray-500 dark:text-gray-400 pointer-events-none z-10" />
            <input
              ref={datePickerRef}
              className="h-10 w-10 lg:w-40 lg:h-auto lg:pl-10 lg:pr-3 lg:py-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-transparent lg:text-gray-700 outline-none dark:border-gray-700 dark:bg-gray-800 dark:lg:text-gray-300 cursor-pointer"
              placeholder="选择日期范围"
            />
          </div>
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
                导出数据
              </DropdownItem>
            </Dropdown>
          </div>
        </div>
      </div>

      {/* 关键指标概览 */}
      <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-3">
        <div className="flex items-center justify-between p-4 bg-brand-50 dark:bg-brand-500/15 rounded-xl">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">毛利率</p>
            <p className="mt-1 text-xl font-bold text-brand-500">25.2%</p>
          </div>
          <div className="text-xs text-success-500 flex items-center gap-1">
            <span>↑ 1.8%</span>
          </div>
        </div>
        <div className="flex items-center justify-between p-4 bg-success-50 dark:bg-success-500/15 rounded-xl">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">净利润率</p>
            <p className="mt-1 text-xl font-bold text-success-500">18.5%</p>
          </div>
          <div className="text-xs text-success-500 flex items-center gap-1">
            <span>↑ 0.5%</span>
          </div>
        </div>
        <div className="flex items-center justify-between p-4 bg-warning-50 dark:bg-warning-500/15 rounded-xl">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">客单价</p>
            <p className="mt-1 text-xl font-bold text-warning-500">¥283</p>
          </div>
          <div className="text-xs text-success-500 flex items-center gap-1">
            <span>↑ 5.2%</span>
          </div>
        </div>
      </div>

      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="min-w-[1000px] xl:min-w-full">
          <Chart options={options} series={series} type="area" height={350} />
        </div>
      </div>
    </div>
  );
}