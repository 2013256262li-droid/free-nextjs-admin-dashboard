import type { Metadata } from "next";
import { EcommerceMetrics } from "@/components/ecommerce/EcommerceMetrics";
import React from "react";
import MonthlyTarget from "@/components/ecommerce/MonthlyTarget";
import MonthlySalesChart from "@/components/ecommerce/MonthlySalesChart";
import StatisticsChart from "@/components/ecommerce/StatisticsChart";
import RecentOrders from "@/components/ecommerce/RecentOrders";
import DemographicCard from "@/components/ecommerce/DemographicCard";
import RecentActivities from "@/components/ecommerce/RecentActivities";

export const metadata: Metadata = {
  title: "运营分析首页 | 智能电商后台管理系统",
  description: "实时监控业务数据，追踪运营指标，洞察市场趋势",
};

export default function Ecommerce() {
  return (
    <div className="space-y-6">
      {/* 页面标题区域 */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-white/90 sm:text-2xl">
            运营分析概览
          </h2>
          <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
            欢迎回来！这是您的实时业务数据仪表盘
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
            导出报表
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-theme-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
            刷新数据
          </button>
        </div>
      </div>

      {/* 关键指标卡片 - 首屏最上方 */}
      <section>
        <EcommerceMetrics />
      </section>

      {/* 图表区域 - 趋势展示 */}
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {/* 左侧 - 销售趋势图 */}
        <div className="col-span-12 xl:col-span-7">
          <MonthlySalesChart />
        </div>

        {/* 右侧 - 月度目标完成度 */}
        <div className="col-span-12 xl:col-span-5">
          <MonthlyTarget />
        </div>
      </div>

      {/* 详细统计图表 */}
      <section>
        <StatisticsChart />
      </section>

      {/* 底部数据区域 */}
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {/* 左侧 - 最近订单 */}
        <div className="col-span-12 xl:col-span-7">
          <RecentOrders />
        </div>

        {/* 右侧 - 客户地理分布 */}
        <div className="col-span-12 xl:col-span-5">
          <DemographicCard />
        </div>
      </div>

      {/* 最近活动区域 */}
      <section>
        <RecentActivities />
      </section>
    </div>
  );
}
