"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface Point {
  month: string;
  sendura: number;
  shopify: number;
}

export function DistributionChart({ data }: { data: Point[] }) {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="gradSendura" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradShopify" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e2e8f0"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #e2e8f0",
              fontSize: 12,
              boxShadow: "0 12px 30px -10px rgba(15, 23, 42, 0.18)",
            }}
            labelStyle={{ color: "#0F172A", fontWeight: 600 }}
          />
          <Area
            type="monotone"
            dataKey="sendura"
            name="Sendura Local"
            stroke="#2563EB"
            strokeWidth={2.4}
            fill="url(#gradSendura)"
          />
          <Area
            type="monotone"
            dataKey="shopify"
            name="Shopify Nacional"
            stroke="#7C3AED"
            strokeWidth={2.4}
            fill="url(#gradShopify)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
