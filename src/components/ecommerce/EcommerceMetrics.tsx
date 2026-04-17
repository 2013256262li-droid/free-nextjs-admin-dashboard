"use client";
import React from "react";
import Badge from "../ui/badge/Badge";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BoxIconLine,
  GroupIcon,
  DollarLineIcon,
  PieChartIcon,
} from "@/icons";

export const EcommerceMetrics = () => {
  const metrics = [
    {
      title: "总收入",
      value: "¥128.5K",
      change: "+12.5%",
      trend: "up",
      icon: <DollarLineIcon className="text-gray-800 size-6 dark:text-white/90" />,
      subtitle: "本月累计",
      iconBg: "bg-brand-50 dark:bg-brand-500/20",
      iconColor: "text-brand-500",
    },
    {
      title: "总订单",
      value: "5,359",
      change: "+8.2%",
      trend: "up",
      icon: <BoxIconLine className="text-gray-800 dark:text-white/90" />,
      subtitle: "较上月",
      iconBg: "bg-success-50 dark:bg-success-500/20",
      iconColor: "text-success-500",
    },
    {
      title: "活跃用户",
      value: "3,782",
      change: "-2.4%",
      trend: "down",
      icon: <GroupIcon className="text-gray-800 dark:text-white/90" />,
      subtitle: "日活跃",
      iconBg: "bg-warning-50 dark:bg-warning-500/20",
      iconColor: "text-warning-500",
    },
    {
      title: "转化率",
      value: "3.24%",
      change: "+0.8%",
      trend: "up",
      icon: <PieChartIcon className="text-gray-800 dark:text-white/90" />,
      subtitle: "访客转客户",
      iconBg: "bg-error-50 dark:bg-error-500/20",
      iconColor: "text-error-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
      {metrics.map((metric, index) => (
        <div
          key={index}
          className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 hover:shadow-lg transition-shadow duration-300"
        >
          <div className="flex items-center justify-between">
            <div
              className={`flex items-center justify-center w-12 h-12 ${metric.iconBg} rounded-xl`}
            >
              <div className={metric.iconColor}>{metric.icon}</div>
            </div>
            <Badge
              color={metric.trend === "up" ? "success" : "error"}
              size="sm"
            >
              {metric.trend === "up" ? <ArrowUpIcon /> : <ArrowDownIcon />}
              {metric.change}
            </Badge>
          </div>

          <div className="mt-5">
            <h4 className="font-bold text-gray-800 text-title-sm dark:text-white/90">
              {metric.value}
            </h4>
            <div className="flex items-center justify-between mt-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {metric.title}
              </span>
              <span className="text-xs text-gray-400 dark:text-gray-500">
                {metric.subtitle}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
