import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const [currencies, commodities] = await Promise.all([
      db.currency.findMany({
        orderBy: { pair: "asc" },
      }),
      db.commodity.findMany({
        orderBy: { name: "asc" },
      }),
    ]);

    // Generate sparkline data (mock)
    const generateSparkline = (base: number, volatility: number = 0.02) => {
      return Array.from({ length: 7 }, () => base * (1 + (Math.random() - 0.5) * volatility * 2));
    };

    return successResponse({
      indices: [
        { name: "ISX Index", value: 612.45, change: "+2.8%", positive: true },
        { name: "Inflation Rate", value: "4.2%", change: "-0.3%", positive: true },
        { name: "GDP Growth", value: "3.8%", change: "+0.5%", positive: true },
        { name: "Forex Reserves", value: "$87B", change: "+1.2%", positive: true },
      ],
      currencies: currencies.map(c => ({
        pair: c.pair,
        base: c.base,
        quote: c.quote,
        value: c.rate,
        change24h: c.change24h,
        positive: c.change24h >= 0,
        changePercent: `${c.change24h >= 0 ? "+" : ""}${c.change24h.toFixed(2)}%`,
        sparkline: generateSparkline(c.rate),
      })),
      commodities: commodities.map(c => ({
        name: c.name,
        type: c.type,
        price: c.price,
        unit: c.unit,
        change24h: c.change24h,
        positive: c.change24h >= 0,
        changePercent: `${c.change24h >= 0 ? "+" : ""}${c.change24h.toFixed(2)}%`,
        sparkline: generateSparkline(c.price),
      })),
    }, null);
  } catch (error: any) {
    console.error("Dashboard error:", error);
    return errorResponse("INTERNAL_ERROR", error.message, 500);
  }
}
