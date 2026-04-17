"use client";
import React, { useState } from "react";
import Badge from "../ui/badge/Badge";
import Image from "next/image";
import { MoreDotIcon, BellIcon, MailIcon, TaskIcon } from "@/icons";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";

interface Activity {
  id: number;
  type: "order" | "user" | "system" | "alert";
  title: string;
  description: string;
  time: string;
  status: "success" | "warning" | "info" | "error";
  avatar?: string;
  icon?: React.ReactNode;
}

const activities: Activity[] = [
  {
    id: 1,
    type: "order",
    title: "新订单 #10245",
    description: "张三购买了 MacBook Pro 13\"",
    time: "2分钟前",
    status: "success",
    avatar: "/images/user/user-01.jpg",
  },
  {
    id: 2,
    type: "user",
    title: "新用户注册",
    description: "李四完成账号注册并激活",
    time: "15分钟前",
    status: "info",
    avatar: "/images/user/user-02.jpg",
  },
  {
    id: 3,
    type: "system",
    title: "库存预警",
    description: "iPhone 15 Pro Max 库存不足 50 件",
    time: "1小时前",
    status: "warning",
    icon: <TaskIcon className="text-warning-500 size-5" />,
  },
  {
    id: 4,
    type: "order",
    title: "退款申请",
    description: "王五申请退款 ¥879.00",
    time: "2小时前",
    status: "error",
    avatar: "/images/user/user-03.jpg",
  },
  {
    id: 5,
    type: "system",
    title: "系统更新",
    description: "系统将于今晚 02:00 进行维护",
    time: "3小时前",
    status: "info",
    icon: <BellIcon className="text-brand-500 size-5" />,
  },
  {
    id: 6,
    type: "user",
    title: "VIP 升级",
    description: "赵六升级为年度 VIP 会员",
    time: "5小时前",
    status: "success",
    avatar: "/images/user/user-04.jpg",
  },
];

export default function RecentActivities() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "orders" | "users" | "system">("all");

  function toggleDropdown() {
    setIsOpen(!isOpen);
  }

  function closeDropdown() {
    setIsOpen(false);
  }

  const filteredActivities =
    activeTab === "all"
      ? activities
      : activities.filter((activity) => {
          if (activeTab === "orders") return activity.type === "order";
          if (activeTab === "users") return activity.type === "user";
          if (activeTab === "system")
            return activity.type === "system" || activity.type === "alert";
          return true;
        });

  const getStatusBadge = (status: Activity["status"]) => {
    const statusMap = {
      success: { color: "success" as const, text: "成功" },
      warning: { color: "warning" as const, text: "警告" },
      info: { color: "info" as const, text: "通知" },
      error: { color: "error" as const, text: "待处理" },
    };
    return statusMap[status];
  };

  const tabs = [
    { key: "all" as const, label: "全部" },
    { key: "orders" as const, label: "订单" },
    { key: "users" as const, label: "用户" },
    { key: "system" as const, label: "系统" },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-3 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            最近活动
          </h3>
          <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
            实时跟踪平台动态和用户行为
          </p>
        </div>

        <div className="flex items-center gap-3">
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
                标记全部已读
              </DropdownItem>
              <DropdownItem
                onItemClick={closeDropdown}
                className="flex w-full font-normal text-left text-gray-500 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
              >
                查看全部
              </DropdownItem>
            </Dropdown>
          </div>
        </div>
      </div>

      {/* 标签页切换 */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.key
                ? "bg-brand-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 活动列表 */}
      <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar pr-1">
        {filteredActivities.map((activity) => {
          const badge = getStatusBadge(activity.status);
          return (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
            >
              {/* 头像或图标 */}
              <div className="flex-shrink-0">
                {activity.avatar ? (
                  <div className="relative">
                    <div className="h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        width={48}
                        height={48}
                        src={activity.avatar}
                        alt={activity.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div
                      className={`absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-white dark:border-gray-900 ${
                        activity.status === "success"
                          ? "bg-success-500"
                          : activity.status === "warning"
                          ? "bg-warning-500"
                          : activity.status === "error"
                          ? "bg-error-500"
                          : "bg-brand-500"
                      }`}
                    ></div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-12 w-12 bg-gray-100 dark:bg-gray-800 rounded-full">
                    {activity.icon}
                  </div>
                )}
              </div>

              {/* 内容区域 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-medium text-gray-800 dark:text-white/90 truncate">
                    {activity.title}
                  </h4>
                  <Badge size="sm" color={badge.color}>
                    {badge.text}
                  </Badge>
                </div>
                <p className="mt-1 text-gray-500 text-theme-sm dark:text-gray-400 line-clamp-2">
                  {activity.description}
                </p>
                <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
                  {activity.time}
                </p>
              </div>
            </div>
          );
        })}

        {filteredActivities.length === 0 && (
          <div className="flex flex-col items-center justify-center py-10">
            <div className="text-gray-400 dark:text-gray-500 mb-2">
              <MailIcon className="size-10" />
            </div>
            <p className="text-gray-500 dark:text-gray-400">暂无相关活动</p>
          </div>
        )}
      </div>

      {/* 查看更多按钮 */}
      <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
        <button className="w-full py-2 text-sm font-medium text-brand-500 hover:text-brand-600 dark:text-brand-400 dark:hover:text-brand-300 transition-colors">
          查看全部活动 →
        </button>
      </div>
    </div>
  );
}
