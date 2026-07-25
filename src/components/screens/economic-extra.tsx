"use client";

import { ScreenWrapper, GlassHeader, BottomNav, MidanAvatar, CategoryChip, Tag, SectionHeader, StatBlock, Sparkline } from "@/components/midan-ui";
import { useShowcase } from "@/components/showcase/showcase-context";
import { useNav, NavBack, NavLink } from "@/components/showcase/nav-components";
import { marketData, midanUsers } from "@/lib/midan-data";
import {
  Search, ChevronLeft, ChevronRight, TrendingUp, TrendingDown, ArrowUpRight,
  ArrowDownRight, DollarSign, Coins, Banknote, LineChart, BarChart3, PieChart,
  Activity, Percent, Calendar, Clock, Flame, Filter, Star, Crown, Award,
  Zap, Check, X, Plus, Download, Share2, Play, FileText, Lock, CheckCircle2,
  MapPin, Users, Building2, Briefcase, CreditCard, Wallet, ArrowDownLeft,
  ArrowUpRight as ArrowUp, ChevronDown, Info, AlertCircle, Sparkles
} from "lucide-react";
import { useState } from "react";

// ============ CURRENCY DETAIL ============
export function CurrencyDetailScreen() {
  const { lang } = useShowcase();
  const currency = marketData.currency[0];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{currency.pair}</h2>
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Star className="w-4 h-4 text-foreground" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div className="bg-gradient-to-br from-secondary to-[#001F33] rounded-2xl p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] opacity-80">{lang === "ar" ? "سعر الصرف الحالي" : "Current Exchange Rate"}</p>
            <span className="px-2 py-0.5 rounded-full bg-white/15 text-[9px] font-bold">LIVE</span>
          </div>
          <p className="text-3xl font-bold">{currency.value} <span className="text-sm opacity-70">IQD</span></p>
          <div className={`flex items-center gap-1 text-sm font-semibold ${currency.positive ? "text-emerald-400" : "text-red-400"}`}>
            {currency.positive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
            {currency.change}
          </div>
        </div>
        <div className="flex gap-2">
          {["1H", "1D", "1W", "1M", "1Y"].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 1} />
          ))}
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <svg viewBox="0 0 280 100" className="w-full h-24">
            <defs>
              <linearGradient id="cur-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={currency.positive ? "#16A34A" : "#DC2626"} stopOpacity="0.3" />
                <stop offset="100%" stopColor={currency.positive ? "#16A34A" : "#DC2626"} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,80 L30,75 L60,70 L90,65 L120,55 L150,50 L180,45 L210,40 L240,30 L280,20 L280,100 L0,100 Z" fill="url(#cur-grad)" />
            <path d="M0,80 L30,75 L60,70 L90,65 L120,55 L150,50 L180,45 L210,40 L240,30 L280,20" fill="none" stroke={currency.positive ? "#16A34A" : "#DC2626"} strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <StatBlock label={lang === "ar" ? "أعلى (يوم)" : "High (24h)"} value="1,315" />
          <StatBlock label={lang === "ar" ? "أدنى (يوم)" : "Low (24h)"} value="1,305" />
          <StatBlock label={lang === "ar" ? "افتتاح" : "Open"} value="1,308" />
          <StatBlock label={lang === "ar" ? "إغلاق سابق" : "Previous Close"} value="1,308" />
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "تحويل سريع" : "Quick Convert"} />
          <div className="flex items-center gap-2">
            <input type="number" defaultValue="100" className="flex-1 px-3 py-2 rounded-xl bg-muted text-sm outline-none" />
            <span className="text-xs font-bold text-muted-foreground">USD</span>
            <ChevronRight className="w-4 h-4 text-muted-foreground rtl-flip" />
            <div className="flex-1 px-3 py-2 rounded-xl bg-primary/10 text-sm font-bold text-primary">131,000</div>
            <span className="text-xs font-bold text-muted-foreground">IQD</span>
          </div>
        </div>
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ CURRENCY CONVERTER ============
export function CurrencyConverterScreen() {
  const { lang } = useShowcase();
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("IQD");
  const rates: Record<string, number> = { USD: 1, IQD: 1310, EUR: 0.92, GBP: 0.79, AED: 3.67 };
  const converted = (parseFloat(amount || "0") * rates[from] / rates[to]).toFixed(2);
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "محوّل العملات" : "Currency Converter"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div className="bg-card rounded-2xl p-4 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "من" : "From"}</label>
          <div className="flex gap-2 mb-3">
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="flex-1 px-3 py-3 rounded-xl bg-muted text-lg font-bold outline-none" />
            <select value={from} onChange={(e) => setFrom(e.target.value)} className="px-3 py-3 rounded-xl bg-muted text-sm font-bold outline-none">
              {Object.keys(rates).map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex justify-center mb-3">
            <button onClick={() => { const t = from; setFrom(to); setTo(t); }} className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
              <ArrowDownRight className="w-4 h-4 text-primary rotate-90" />
            </button>
          </div>
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "إلى" : "To"}</label>
          <div className="flex gap-2">
            <div className="flex-1 px-3 py-3 rounded-xl bg-primary/10 text-lg font-bold text-primary">{converted}</div>
            <select value={to} onChange={(e) => setTo(e.target.value)} className="px-3 py-3 rounded-xl bg-muted text-sm font-bold outline-none">
              {Object.keys(rates).map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="bg-gradient-to-br from-secondary to-[#001F33] rounded-2xl p-4 text-white text-center">
          <p className="text-[10px] opacity-80">{lang === "ar" ? "معدل الصرف" : "Exchange Rate"}</p>
          <p className="text-2xl font-bold">1 {from} = {(rates[from] / rates[to]).toFixed(4)} {to}</p>
          <p className="text-[10px] opacity-60 mt-1">{lang === "ar" ? "آخر تحديث: الآن" : "Updated: just now"}</p>
        </div>
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ GOLD PRICES ============
export function GoldPricesScreen() {
  const { lang } = useShowcase();
  const goldPrices = [
    { karat: "24K", karatAr: "عيار ٢٤", price: "178,500", change: "+0.8%", positive: true },
    { karat: "22K", karatAr: "عيار ٢٢", price: "163,650", change: "+0.7%", positive: true },
    { karat: "21K", karatAr: "عيار ٢١", price: "156,250", change: "+0.6%", positive: true },
    { karat: "18K", karatAr: "عيار ١٨", price: "133,875", change: "+0.5%", positive: true },
    { karat: "Ounce", karatAr: "أونصة", price: "$2,415", change: "+0.6%", positive: true },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "أسعار الذهب" : "Gold Prices"}</h2>
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Star className="w-4 h-4 text-foreground" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        <div className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] opacity-80">{lang === "ar" ? "الذهب عيار ٢١" : "Gold 21K (per gram)"}</p>
              <p className="text-2xl font-bold">156,250 IQD</p>
            </div>
            <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center text-2xl">🥇</div>
          </div>
          <p className="text-[10px] text-amber-200 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +0.6% today</p>
        </div>
        <div className="space-y-2">
          {goldPrices.map((g, i) => (
            <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 text-lg">🥇</div>
                <div>
                  <p className="text-xs font-bold text-foreground">{lang === "ar" ? g.karatAr : g.karat}</p>
                  <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "للغرام" : "per gram"}</p>
                </div>
              </div>
              <div className="text-end">
                <p className="text-sm font-bold text-foreground">{g.price}</p>
                <p className={`text-[10px] font-semibold ${g.positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>{g.change}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ OIL PRICES ============
export function OilPricesScreen() {
  const { lang } = useShowcase();
  const oils = [
    { name: "Brent Crude", nameAr: "نفط برنت", price: "$84.50", change: "+1.8%", positive: true, sparkline: [82,83,82.5,83.5,84,83.8,84.5] },
    { name: "WTI Crude", nameAr: "نفط غرب تكساس", price: "$80.25", change: "+1.5%", positive: true, sparkline: [78,79,79.5,80,80.5,80,80.25] },
    { name: "Basra Light", nameAr: "بصرة الخفيف", price: "$82.30", change: "+2.1%", positive: true, sparkline: [80,80.5,81,81.5,82,82.3,82.3] },
    { name: "Kirkuk", nameAr: "كركوك", price: "$79.80", change: "+1.2%", positive: true, sparkline: [78,78.5,79,79.5,79.8,79.7,79.8] },
    { name: "Natural Gas", nameAr: "الغاز الطبيعي", price: "$2.85", change: "+2.1%", positive: true, sparkline: [2.78,2.80,2.82,2.79,2.84,2.85,2.85] },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "أسعار النفط" : "Oil Prices"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        <div className="bg-gradient-to-br from-slate-800 to-black rounded-2xl p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] opacity-80">{lang === "ar" ? "نفط برنت" : "Brent Crude"}</p>
              <p className="text-2xl font-bold">$84.50<span className="text-sm opacity-70">/barrel</span></p>
            </div>
            <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center text-2xl">🛢️</div>
          </div>
          <p className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +1.8% today</p>
        </div>
        <div className="space-y-2">
          {oils.map((o, i) => (
            <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-foreground">{lang === "ar" ? o.nameAr : o.name}</p>
                <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "للبرميل" : "per barrel"}</p>
              </div>
              <Sparkline data={o.sparkline} color={o.positive ? "#16A34A" : "#DC2626"} width={50} height={24} />
              <div className="text-end">
                <p className="text-sm font-bold text-foreground">{o.price}</p>
                <p className={`text-[10px] font-semibold ${o.positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>{o.change}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ STOCK MARKET ============
export function StockMarketScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const stocks = [
    { symbol: "BBI", name: "Baghdad Bank for Investment", price: "12.45", change: "+3.2%", positive: true },
    { symbol: "NIOC", name: "North Oil Company", price: "28.90", change: "+1.8%", positive: true },
    { symbol: "ZAIN", name: "Zain Iraq", price: "8.75", change: "-0.5%", positive: false },
    { symbol: "ASCL", name: "Asiacell", price: "15.20", change: "+2.1%", positive: true },
    { symbol: "TBI", name: "Trade Bank of Iraq", price: "32.50", change: "+1.5%", positive: true },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader>
        <div className="flex items-center justify-between mb-3">
          <NavBack />
          <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "سوق العراق" : "ISX Market"}</h2>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Search className="w-4 h-4 text-foreground" /></button>
        </div>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-4 text-white">
          <p className="text-[10px] opacity-80">{lang === "ar" ? "مؤشر سوق العراق" : "ISX Index"}</p>
          <p className="text-3xl font-bold">612.45</p>
          <div className="flex items-center gap-1 text-emerald-200 text-sm font-semibold"><ArrowUpRight className="w-4 h-4" /> +16.62 (+2.8%)</div>
        </div>
        <div className="space-y-2">
          {stocks.map((s) => (
            <button key={s.symbol} onClick={() => navigate("stock-detail", { symbol: s.symbol })} className="w-full bg-card rounded-2xl p-3 border border-border/40 shadow-soft flex items-center justify-between hover:bg-muted/50">
              <div className="text-start">
                <p className="text-xs font-bold text-foreground">{s.symbol}</p>
                <p className="text-[10px] text-muted-foreground truncate max-w-[140px]">{s.name}</p>
              </div>
              <div className="text-end">
                <p className="text-sm font-bold text-foreground">{s.price}</p>
                <p className={`text-[10px] font-semibold ${s.positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>{s.change}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ STOCK DETAIL ============
export function StockDetailScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">BBI</h2>
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Star className="w-4 h-4 text-foreground" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div>
          <p className="text-[10px] text-muted-foreground">Baghdad Bank for Investment</p>
          <div className="flex items-end gap-2">
            <p className="text-3xl font-bold text-foreground">12.45 <span className="text-sm text-muted-foreground">IQD</span></p>
            <span className="text-sm font-semibold text-emerald-600 mb-1">+0.39 (+3.2%)</span>
          </div>
        </div>
        <div className="flex gap-2">
          {["1D", "1W", "1M", "3M", "1Y"].map((t, i) => <CategoryChip key={t} label={t} active={i === 1} />)}
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <svg viewBox="0 0 280 100" className="w-full h-24">
            <defs>
              <linearGradient id="stk-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#16A34A" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#16A34A" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,80 L30,70 L60,75 L90,60 L120,55 L150,50 L180,40 L210,35 L240,25 L280,15 L280,100 L0,100 Z" fill="url(#stk-grad)" />
            <path d="M0,80 L30,70 L60,75 L90,60 L120,55 L150,50 L180,40 L210,35 L240,25 L280,15" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <StatBlock label={lang === "ar" ? "أعلى" : "High"} value="12.50" />
          <StatBlock label={lang === "ar" ? "أدنى" : "Low"} value="11.98" />
          <StatBlock label={lang === "ar" ? "الحجم" : "Volume"} value="2.4M" />
          <StatBlock label={lang === "ar" ? "القيمة السوقية" : "Market Cap"} value="845M" />
        </div>
        <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "تداول" : "Trade"}
        </button>
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ CRYPTO PRICES ============
export function CryptoPricesScreen() {
  const { lang } = useShowcase();
  const cryptos = [
    { name: "Bitcoin", symbol: "BTC", price: "$67,420", change: "+2.4%", positive: true, icon: "₿", color: "#F7931A" },
    { name: "Ethereum", symbol: "ETH", price: "$3,485", change: "+1.8%", positive: true, icon: "Ξ", color: "#627EEA" },
    { name: "Tether", symbol: "USDT", price: "$1.00", change: "+0.0%", positive: true, icon: "₮", color: "#26A17B" },
    { name: "BNB", symbol: "BNB", price: "$585", change: "-0.8%", positive: false, icon: "B", color: "#F3BA2F" },
    { name: "Solana", symbol: "SOL", price: "$172", change: "+4.5%", positive: true, icon: "◎", color: "#9945FF" },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "العملات الرقمية" : "Crypto Prices"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-2">
        {cryptos.map((c, i) => (
          <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: c.color }}>{c.icon}</div>
            <div className="flex-1">
              <p className="text-xs font-bold text-foreground">{c.name}</p>
              <p className="text-[10px] text-muted-foreground">{c.symbol}</p>
            </div>
            <div className="text-end">
              <p className="text-sm font-bold text-foreground">{c.price}</p>
              <p className={`text-[10px] font-semibold ${c.positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>{c.change}</p>
            </div>
          </div>
        ))}
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ INFLATION CALCULATOR ============
export function InflationCalculatorScreen() {
  const { lang } = useShowcase();
  const [amount, setAmount] = useState("1000");
  const [years, setYears] = useState(5);
  const inflationRate = 4.2;
  const futureValue = (parseFloat(amount || "0") * Math.pow(1 + inflationRate / 100, years)).toFixed(2);
  const lostValue = (parseFloat(futureValue) - parseFloat(amount || "0")).toFixed(2);
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "حاسبة التضخم" : "Inflation Calculator"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "المبلغ الحالي" : "Current Amount"}</label>
          <div className="flex gap-2">
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="flex-1 px-3 py-3 rounded-xl bg-muted text-lg font-bold outline-none" />
            <span className="px-3 py-3 rounded-xl bg-muted text-sm font-bold flex items-center">IQD</span>
          </div>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <label className="text-[11px] font-semibold text-muted-foreground">{lang === "ar" ? "عدد السنوات" : "Years"}</label>
            <span className="text-sm font-bold text-primary">{years}</span>
          </div>
          <input type="range" min="1" max="30" value={years} onChange={(e) => setYears(+e.target.value)} className="w-full accent-[#C1121F]" />
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">{lang === "ar" ? "معدل التضخم" : "Inflation Rate"}</span>
            <span className="text-sm font-bold text-amber-600">4.2%</span>
          </div>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-red-600 rounded-2xl p-4 text-white">
          <p className="text-[10px] opacity-80">{lang === "ar" ? "القيمة المستقبلية المطلوبة" : "Future Value Needed"}</p>
          <p className="text-3xl font-bold">{parseFloat(futureValue).toLocaleString()}</p>
          <p className="text-[10px] opacity-80 mt-1">{lang === "ar" ? `للحفاظ على قوة ${amount} شرائية` : `To maintain ${amount} purchasing power`}</p>
          <div className="mt-3 pt-3 border-t border-white/20">
            <p className="text-[10px] opacity-80">{lang === "ar" ? "القيمة المفقودة" : "Value Lost"}</p>
            <p className="text-lg font-bold">{parseFloat(lostValue).toLocaleString()} IQD</p>
          </div>
        </div>
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ INVESTMENT DETAIL ============
export function InvestmentDetailScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <div className="flex gap-2">
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Star className="w-4 h-4 text-foreground" /></button>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Share2 className="w-4 h-4 text-foreground" /></button>
        </div>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3">
        <div className="relative h-40 rounded-2xl overflow-hidden mb-4">
          <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800" className="w-full h-full object-cover" alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3">
            <Tag label={lang === "ar" ? "مشروع حكومي" : "Government"} color="primary" />
            <h2 className="text-sm font-bold text-white mt-1">Karbala Solar Power Plant</h2>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-[9px] text-muted-foreground">Budget</p>
            <p className="text-sm font-bold text-foreground">$450M</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-[9px] text-muted-foreground">ROI</p>
            <p className="text-sm font-bold text-emerald-600">12.5%</p>
          </div>
          <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft text-center">
            <p className="text-[9px] text-muted-foreground">Duration</p>
            <p className="text-sm font-bold text-foreground">5y</p>
          </div>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft mb-4">
          <SectionHeader title={lang === "ar" ? "الوصف" : "Description"} />
          <p className="text-xs text-muted-foreground leading-relaxed">Construction of a 250MW solar power plant in Karbala province, contributing to Iraq's renewable energy goals and reducing carbon emissions by 400,000 tons annually.</p>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft mb-4">
          <SectionHeader title={lang === "ar" ? "المتطلبات" : "Requirements"} />
          <ul className="space-y-2">
            {["Min investment: $50,000", "Accredited investors only", "5-year lock period", "Quarterly dividends"].map((r) => (
              <li key={r} className="flex items-start gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />{r}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6">
        <button onClick={() => navigate("portfolio")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "استثمر الآن" : "Invest Now"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ PORTFOLIO ============
export function PortfolioScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "محفظتي" : "Portfolio"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-4 text-white">
          <p className="text-[10px] opacity-80">{lang === "ar" ? "القيمة الإجمالية" : "Total Value"}</p>
          <p className="text-3xl font-bold">$124,580</p>
          <p className="text-[10px] text-emerald-200 flex items-center gap-1 mt-1"><TrendingUp className="w-3 h-3" /> +$8,420 (+7.2%) this month</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <StatBlock label={lang === "ar" ? "مستثمر" : "Invested"} value="$100K" />
          <StatBlock label={lang === "ar" ? "أرباح" : "Returns"} value="+$24.5K" change="+24.5%" />
        </div>
        <div>
          <SectionHeader title={lang === "ar" ? "استثماراتي" : "My Investments"} />
          <div className="space-y-2">
            {[
              { name: "Karbala Solar", amount: "$50K", return: "+12.5%", icon: "☀️", color: "#F59E0B" },
              { name: "Basra Port", amount: "$30K", return: "+9.8%", icon: "🚢", color: "#669BBC" },
              { name: "Tech Hub Fund", amount: "$20K", return: "+18.2%", icon: "💻", color: "#8B5CF6" },
            ].map((inv, i) => (
              <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ backgroundColor: `${inv.color}15` }}>{inv.icon}</div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-foreground">{inv.name}</p>
                  <p className="text-[10px] text-muted-foreground">{inv.amount}</p>
                </div>
                <span className="text-xs font-bold text-emerald-600">{inv.return}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ ROI CALCULATOR ============
export function RoiCalculatorScreen() {
  const { lang } = useShowcase();
  const [invested, setInvested] = useState("10000");
  const [returned, setReturned] = useState("12500");
  const roi = ((parseFloat(returned || "0") - parseFloat(invested || "0")) / parseFloat(invested || "1") * 100).toFixed(2);
  const profit = (parseFloat(returned || "0") - parseFloat(invested || "0")).toFixed(2);
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center gap-2">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "حاسبة العائد" : "ROI Calculator"}</h2>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "المبلغ المستثمر" : "Amount Invested"}</label>
          <input type="number" value={invested} onChange={(e) => setInvested(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-muted text-lg font-bold outline-none" />
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "المبلغ المسترد" : "Amount Returned"}</label>
          <input type="number" value={returned} onChange={(e) => setReturned(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-muted text-lg font-bold outline-none" />
        </div>
        <div className={`rounded-2xl p-4 text-white text-center ${parseFloat(roi) >= 0 ? "bg-gradient-to-br from-emerald-600 to-emerald-800" : "bg-gradient-to-br from-red-500 to-red-700"}`}>
          <p className="text-[10px] opacity-80">{lang === "ar" ? "معدل العائد" : "Return on Investment"}</p>
          <p className="text-4xl font-bold">{parseFloat(roi) >= 0 ? "+" : ""}{roi}%</p>
          <p className="text-sm opacity-90 mt-2">{lang === "ar" ? "الربح" : "Profit"}: ${parseFloat(profit).toLocaleString()}</p>
        </div>
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ LESSON PLAYER ============
export function LessonPlayerScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="relative aspect-video bg-black">
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800" className="w-full h-full object-cover opacity-70" alt="" />
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
            <Play className="w-6 h-6 text-primary ml-1" fill="currentColor" />
          </button>
        </div>
        <div className="absolute top-12 left-3">
          <NavBack />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3">
        <div className="flex items-center gap-2 mb-2">
          <Tag label={lang === "ar" ? "درس ٣ من ٢٤" : "Lesson 3 of 24"} color="primary" />
          <span className="text-[10px] text-muted-foreground">22:10</span>
        </div>
        <h1 className="text-base font-bold text-foreground mb-2">Cash Flow Models</h1>
        <div className="flex items-center gap-2 mb-4">
          <MidanAvatar src="https://i.pravatar.cc/150?img=51" name="Dr. Hassan" size={28} verified />
          <p className="text-[10px] text-muted-foreground">Dr. Hassan Al-Askari</p>
        </div>
        <div className="bg-muted rounded-full h-1.5 mb-4">
          <div className="h-1.5 rounded-full gradient-primary" style={{ width: "12%" }} />
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft mb-3">
          <SectionHeader title={lang === "ar" ? "ملاحظات الدرس" : "Lesson Notes"} />
          <p className="text-xs text-muted-foreground leading-relaxed">Cash flow models are essential for evaluating investment opportunities. Key components include operating cash flow, investing cash flow, and financing cash flow.</p>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "موارد إضافية" : "Resources"} />
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-2 bg-muted/50 rounded-xl">
              <FileText className="w-4 h-4 text-red-500" />
              <span className="text-xs text-foreground flex-1">Cash_Flow_Template.xlsx</span>
              <Download className="w-3.5 h-3.5 text-primary" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6 flex gap-2">
        <button className="px-4 py-3 rounded-2xl bg-muted text-foreground font-semibold text-sm">Prev</button>
        <button onClick={() => navigate("quiz")} className="flex-1 py-3 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">{lang === "ar" ? "الدرس التالي" : "Next Lesson"}</button>
      </div>
    </ScreenWrapper>
  );
}

// ============ QUIZ ============
export function QuizScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const [selected, setSelected] = useState<number | null>(2);
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "اختبار" : "Quiz"}</h2>
        <div className="px-3 py-1 rounded-full bg-primary/10">
          <span className="text-[10px] font-bold text-primary">3/10</span>
        </div>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3">
        <div className="bg-muted rounded-full h-1.5 mb-6">
          <div className="h-1.5 rounded-full gradient-primary" style={{ width: "30%" }} />
        </div>
        <p className="text-[10px] text-muted-foreground mb-2">{lang === "ar" ? "سؤال ٣" : "Question 3"}</p>
        <h3 className="text-sm font-bold text-foreground mb-4 leading-snug">
          {lang === "ar" ? "ما هو المكون الرئيسي للتدفق النقدي التشغيلي؟" : "What is the main component of operating cash flow?"}
        </h3>
        <div className="space-y-2">
          {["Net income + non-cash expenses", "Capital expenditures", "Dividend payments", "Loan repayments"].map((opt, i) => (
            <button key={i} onClick={() => setSelected(i)} className={`w-full flex items-center gap-3 p-3 rounded-2xl border-2 text-start transition-all ${selected === i ? "border-primary bg-primary/5" : "border-border bg-card"}`}>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selected === i ? "border-primary" : "border-muted-foreground"}`}>
                {selected === i && <div className="w-3 h-3 rounded-full gradient-primary" />}
              </div>
              <span className={`text-xs ${selected === i ? "text-primary font-bold" : "text-foreground"}`}>{opt}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6 flex gap-2">
        <button className="px-4 py-3 rounded-2xl bg-muted text-foreground font-semibold text-sm">Skip</button>
        <button onClick={() => navigate("certificate")} className="flex-1 py-3 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">{lang === "ar" ? "التالي" : "Submit"}</button>
      </div>
    </ScreenWrapper>
  );
}

// ============ CERTIFICATE ============
export function CertificateScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "الشهادة" : "Certificate"}</h2>
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><Share2 className="w-4 h-4 text-foreground" /></button>
      </GlassHeader>
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-24 h-24 rounded-full bg-amber-500 flex items-center justify-center mb-6 animate-scale-in">
          <Award className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2 text-center">{lang === "ar" ? "تهانينا!" : "Congratulations!"}</h1>
        <p className="text-xs text-muted-foreground text-center mb-6 max-w-[260px]">{lang === "ar" ? "لقد أكملت دورة النمذجة المالية المتقدمة بنجاح" : "You've successfully completed the Financial Modeling Masterclass"}</p>
        <div className="bg-card rounded-2xl p-4 border-2 border-amber-500/30 shadow-soft w-full max-w-[280px] mb-6">
          <div className="text-center">
            <p className="text-[9px] text-muted-foreground uppercase tracking-wider">Certificate of Completion</p>
            <p className="text-base font-bold text-foreground mt-2">{midanUsers[0].nameEn}</p>
            <p className="text-[10px] text-muted-foreground mt-1">has completed</p>
            <p className="text-sm font-bold text-primary mt-1">Financial Modeling Masterclass</p>
            <div className="flex items-center justify-center gap-1 mt-3">
              {[5,5,5,5,5].map((s, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
            </div>
            <p className="text-[9px] text-muted-foreground mt-2">Score: 95% · 24 lessons · 12 hours</p>
          </div>
        </div>
        <div className="w-full max-w-[260px] space-y-3">
          <button className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary flex items-center justify-center gap-2">
            <Download className="w-4 h-4" /> {lang === "ar" ? "تنزيل الشهادة" : "Download"}
          </button>
          <button onClick={() => navigate("my-courses")} className="w-full py-3.5 rounded-2xl bg-card border border-border text-foreground font-semibold text-sm">{lang === "ar" ? "دوراتي" : "My Courses"}</button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ MY COURSES ============
export function MyCoursesScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const courses = [
    { title: "Financial Modeling Masterclass", progress: 100, lessons: "24/24", status: "completed", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800" },
    { title: "Investment Analysis", progress: 65, lessons: "21/32", status: "in-progress", image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800" },
    { title: "Oil & Gas Fundamentals", progress: 25, lessons: "4/18", status: "in-progress", image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800" },
  ];
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "دوراتي" : "My Courses"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {courses.map((c, i) => (
          <div key={i} className="bg-card rounded-2xl overflow-hidden border border-border/40 shadow-soft">
            <div className="relative h-24">
              <img src={c.image} className="w-full h-full object-cover" alt="" />
              <div className="absolute top-2 right-2">
                {c.status === "completed" ? (
                  <Tag label={lang === "ar" ? "مكتملة" : "Completed"} color="success" />
                ) : (
                  <Tag label={lang === "ar" ? "جارية" : "In Progress"} color="warning" />
                )}
              </div>
            </div>
            <div className="p-3">
              <p className="text-xs font-bold text-foreground">{c.title}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-[10px] text-muted-foreground">{c.lessons} lessons</span>
                <span className="text-[10px] font-bold text-primary">{c.progress}%</span>
              </div>
              <div className="bg-muted rounded-full h-1.5 mt-1">
                <div className="h-1.5 rounded-full gradient-primary" style={{ width: `${c.progress}%` }} />
              </div>
              <button onClick={() => navigate(c.status === "completed" ? "certificate" : "lesson-player")} className="w-full mt-3 py-2 rounded-xl gradient-primary text-white text-xs font-semibold shadow-primary">
                {c.status === "completed" ? (lang === "ar" ? "عرض الشهادة" : "View Certificate") : (lang === "ar" ? "متابعة" : "Continue")}
              </button>
            </div>
          </div>
        ))}
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ EVENT MAP ============
export function EventMapScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "خريطة الفعاليات" : "Events Map"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-blue-100 dark:from-emerald-950 dark:to-blue-950">
          <svg className="w-full h-full" viewBox="0 0 300 500">
            <path d="M50,100 Q150,80 250,120 T280,300 Q200,350 100,320 T50,100" fill="none" stroke="#669BBC" strokeWidth="2" opacity="0.3" />
            <path d="M80,150 L200,200 L180,350 L100,300 Z" fill="#669BBC" opacity="0.1" />
          </svg>
        </div>
        {[
          { x: "30%", y: "25%", name: "Iraq Economic Forum", count: 2 },
          { x: "60%", y: "45%", name: "Basra Oil Summit", count: 1 },
          { x: "45%", y: "70%", name: "Tech Conference", count: 3 },
        ].map((pin, i) => (
          <div key={i} className="absolute -translate-x-1/2 -translate-y-full" style={{ left: pin.x, top: pin.y }}>
            <div className="flex flex-col items-center">
              <div className="px-2 py-1 rounded-lg bg-card shadow-soft-lg mb-1">
                <p className="text-[9px] font-bold text-foreground">{pin.name}</p>
              </div>
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-[10px] font-bold shadow-primary border-2 border-background">
                {pin.count}
              </div>
              <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-primary" />
            </div>
          </div>
        ))}
      </div>
      <BottomNav active="explore" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ MY EVENTS ============
export function MyEventsScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "فعالياتي" : "My Events"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3">
        <div className="flex gap-2 mb-4">
          {[(lang === "ar" ? "قادمة" : "Upcoming"), (lang === "ar" ? "سابقة" : "Past")].map((t, i) => (
            <CategoryChip key={t} label={t} active={i === 0} />
          ))}
        </div>
        <div className="space-y-3">
          {[
            { title: "Iraq Economic Forum 2026", date: "Sep 15-17", location: "Baghdad", status: "registered" },
            { title: "Fintech Workshop", date: "Aug 22", location: "Online", status: "registered" },
          ].map((e, i) => (
            <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
              <div className="flex gap-3">
                <div className="w-14 h-14 rounded-2xl bg-secondary text-white flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-[8px] opacity-80">SEP</span>
                  <span className="text-base font-bold">15</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-foreground">{e.title}</p>
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" />{e.location}</p>
                  <div className="mt-2">
                    <Tag label={lang === "ar" ? "مسجّل" : "Registered"} color="success" />
                  </div>
                </div>
              </div>
              <button onClick={() => navigate("event-detail")} className="w-full mt-3 py-2 rounded-xl bg-muted text-foreground text-xs font-semibold">{lang === "ar" ? "التفاصيل" : "Details"}</button>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="profile" lang={lang} />
    </ScreenWrapper>
  );
}

// ============ EVENT REGISTERED ============
export function EventRegisteredScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-24 h-24 rounded-full bg-emerald-500 flex items-center justify-center mb-6 animate-scale-in">
          <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={2.5} />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2 text-center">{lang === "ar" ? "تم التسجيل!" : "Registered!"}</h1>
        <p className="text-xs text-muted-foreground text-center mb-6 max-w-[260px]">{lang === "ar" ? "تم تسجيلك في المنتدى الاقتصادي العراقي ٢٠٢٦" : "You're registered for Iraq Economic Forum 2026"}</p>
        <div className="bg-card rounded-2xl p-4 border border-border/40 shadow-soft w-full max-w-[280px] mb-6">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-primary" />
            <div>
              <p className="text-[10px] text-muted-foreground">Sep 15-17, 2026</p>
              <p className="text-xs font-bold text-foreground">Baghdad, Iraq</p>
            </div>
          </div>
        </div>
        <div className="w-full max-w-[260px] space-y-3">
          <button onClick={() => navigate("my-events")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">{lang === "ar" ? "فعالياتي" : "My Events"}</button>
          <button onClick={() => navigate("home")} className="w-full py-3.5 rounded-2xl bg-card border border-border text-foreground font-semibold text-sm">{lang === "ar" ? "الرئيسية" : "Home"}</button>
        </div>
      </div>
    </ScreenWrapper>
  );
}

// ============ ADD FUNDS ============
export function AddFundsScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const [amount, setAmount] = useState("100");
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "إضافة رصيد" : "Add Funds"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3 space-y-4">
        <div className="text-center py-4">
          <p className="text-[10px] text-muted-foreground mb-1">{lang === "ar" ? "الرصيد الحالي" : "Current Balance"}</p>
          <p className="text-3xl font-bold text-foreground">$3,420.50</p>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "المبلغ" : "Amount"}</label>
          <div className="flex gap-2">
            <span className="px-3 py-3 rounded-xl bg-muted text-lg font-bold flex items-center">$</span>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="flex-1 px-3 py-3 rounded-xl bg-muted text-lg font-bold outline-none" />
          </div>
          <div className="flex gap-2 mt-3">
            {["50", "100", "250", "500"].map((v) => (
              <button key={v} onClick={() => setAmount(v)} className={`flex-1 py-2 rounded-xl text-xs font-semibold ${amount === v ? "gradient-primary text-white" : "bg-muted text-foreground"}`}>${v}</button>
            ))}
          </div>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "وسيلة الدفع" : "Payment Method"} />
          <div className="space-y-2">
            {[
              { icon: CreditCard, label: "Visa **** 4242", color: "#1A1F71", selected: true },
              { icon: Wallet, label: "Zain Cash", color: "#6D28D9", selected: false },
              { icon: Banknote, label: "Bank Transfer", color: "#16A34A", selected: false },
            ].map((m, i) => {
              const Icon = m.icon;
              return (
                <button key={i} className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 ${m.selected ? "border-primary bg-primary/5" : "border-border"}`}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${m.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: m.color }} />
                  </div>
                  <span className="text-xs font-bold text-foreground flex-1 text-start">{m.label}</span>
                  {m.selected && <Check className="w-4 h-4 text-primary" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6">
        <button onClick={() => navigate("wallet")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? `إضافة $${amount}` : `Add $${amount}`}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ WITHDRAW ============
export function WithdrawScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  const [amount, setAmount] = useState("500");
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "سحب" : "Withdraw"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3 space-y-4">
        <div className="text-center py-4">
          <p className="text-[10px] text-muted-foreground mb-1">{lang === "ar" ? "متاح للسحب" : "Available to Withdraw"}</p>
          <p className="text-3xl font-bold text-foreground">$3,420.50</p>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <label className="text-[11px] font-semibold text-muted-foreground mb-1.5 block">{lang === "ar" ? "مبلغ السحب" : "Withdraw Amount"}</label>
          <div className="flex gap-2">
            <span className="px-3 py-3 rounded-xl bg-muted text-lg font-bold flex items-center">$</span>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="flex-1 px-3 py-3 rounded-xl bg-muted text-lg font-bold outline-none" />
          </div>
          <button className="text-[11px] font-semibold text-primary mt-2">{lang === "ar" ? "سحب الكل" : "Withdraw All"}</button>
        </div>
        <div className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
          <SectionHeader title={lang === "ar" ? "إلى" : "Withdraw To"} />
          <div className="space-y-2">
            {[
              { icon: Banknote, label: "Bank Account - Trade Bank", detail: "**** 8421", color: "#16A34A" },
              { icon: Wallet, label: "Zain Cash", detail: "+964 770 ***1234", color: "#6D28D9" },
            ].map((m, i) => {
              const Icon = m.icon;
              return (
                <button key={i} className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 ${i === 0 ? "border-primary bg-primary/5" : "border-border"}`}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${m.color}15` }}>
                    <Icon className="w-4 h-4" style={{ color: m.color }} />
                  </div>
                  <div className="text-start flex-1">
                    <p className="text-xs font-bold text-foreground">{m.label}</p>
                    <p className="text-[10px] text-muted-foreground">{m.detail}</p>
                  </div>
                  {i === 0 && <Check className="w-4 h-4 text-primary" />}
                </button>
              );
            })}
          </div>
        </div>
        <div className="bg-amber-500/10 rounded-2xl p-3 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-[10px] text-amber-700 dark:text-amber-300">{lang === "ar" ? "السحب يستغرق ٢-٣ أيام عمل. رسوم السحب ١٪." : "Withdrawal takes 2-3 business days. Fee: 1%."}</p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6">
        <button onClick={() => navigate("wallet")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? `سحب $${amount}` : `Withdraw $${amount}`}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ TRANSACTION DETAIL ============
export function TransactionDetailScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "تفاصيل المعاملة" : "Transaction"}</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-4">
        <div className="text-center py-6">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
            <ArrowDownLeft className="w-8 h-8 text-emerald-600" />
          </div>
          <p className="text-[10px] text-muted-foreground">{lang === "ar" ? "استلام" : "Received"}</p>
          <p className="text-3xl font-bold text-emerald-600">+$120.00</p>
          <p className="text-[10px] text-muted-foreground mt-1">Jul 24, 2026 · 2:30 PM</p>
        </div>
        <div className="bg-card rounded-2xl border border-border/40 shadow-soft divide-y divide-border/40">
          {[
            { label: lang === "ar" ? "النوع" : "Type", value: lang === "ar" ? "استشارة" : "Consultation" },
            { label: lang === "ar" ? "من" : "From", value: "Ahmed Al-Kadhimi" },
            { label: lang === "ar" ? "الطريقة" : "Method", value: "Wallet Balance" },
            { label: lang === "ar" ? "رقم المعاملة" : "Transaction ID", value: "MDN240724001" },
            { label: lang === "ar" ? "الحالة" : "Status", value: lang === "ar" ? "مكتملة" : "Completed" },
          ].map((d, i) => (
            <div key={i} className="flex items-center justify-between p-3">
              <span className="text-xs text-muted-foreground">{d.label}</span>
              <span className="text-xs font-bold text-foreground">{d.value}</span>
            </div>
          ))}
        </div>
        <button className="w-full py-3 rounded-2xl bg-card border border-border text-foreground font-semibold text-sm flex items-center justify-center gap-2">
          <Download className="w-4 h-4" /> {lang === "ar" ? "تنزيل الإيصال" : "Download Receipt"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ SUBSCRIPTION ============
export function SubscriptionScreen() {
  const { lang } = useShowcase();
  const { navigate } = useNav();
  return (
    <ScreenWrapper scrollable={false} className="bg-background">
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">Midan Pro</h2>
        <div className="w-9" />
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-4 pt-3 space-y-4">
        <div className="text-center py-4">
          <div className="w-20 h-20 rounded-3xl gradient-primary flex items-center justify-center mx-auto mb-3 shadow-primary">
            <Crown className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Midan Pro</h1>
          <p className="text-xs text-muted-foreground mt-1">{lang === "ar" ? "افتح كل المزايا" : "Unlock all features"}</p>
        </div>
        <div className="bg-gradient-to-br from-secondary to-[#001F33] rounded-2xl p-4 text-white">
          <p className="text-[10px] opacity-80 mb-1">{lang === "ar" ? "ابدأ من" : "Starting from"}</p>
          <p className="text-3xl font-bold">$19<span className="text-sm opacity-70">/month</span></p>
        </div>
        <div className="space-y-2">
          {[
            { icon: CheckCircle2, label: lang === "ar" ? "استشارات غير محدودة" : "Unlimited consultations" },
            { icon: CheckCircle2, label: lang === "ar" ? "محتوى حصري" : "Exclusive content" },
            { icon: CheckCircle2, label: lang === "ar" ? "تحليلات متقدمة" : "Advanced analytics" },
            { icon: CheckCircle2, label: lang === "ar" ? "بدون إعلانات" : "Ad-free experience" },
            { icon: CheckCircle2, label: lang === "ar" ? "أولوية في الدعم" : "Priority support" },
          ].map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="flex items-center gap-3 p-2">
                <Icon className="w-5 h-5 text-emerald-500" />
                <span className="text-xs text-foreground">{f.label}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 glass border-t border-border/40 pb-6">
        <button onClick={() => navigate("wallet")} className="w-full py-3.5 rounded-2xl gradient-primary text-white font-semibold text-sm shadow-primary">
          {lang === "ar" ? "اشترك الآن - $١٩/شهر" : "Subscribe - $19/month"}
        </button>
      </div>
    </ScreenWrapper>
  );
}

// ============ PAYMENT METHODS ============
export function PaymentMethodsScreen() {
  const { lang } = useShowcase();
  return (
    <ScreenWrapper className="bg-background" scrollable={false}>
      <GlassHeader className="flex items-center justify-between">
        <NavBack />
        <h2 className="text-base font-bold text-foreground">{lang === "ar" ? "وسائل الدفع" : "Payment Methods"}</h2>
        <button className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center shadow-primary"><Plus className="w-4 h-4 text-white" /></button>
      </GlassHeader>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-3 space-y-3">
        {[
          { type: "Visa", last4: "4242", expiry: "12/27", color: "#1A1F71", icon: CreditCard, default: true },
          { type: "Mastercard", last4: "8888", expiry: "08/26", color: "#EB001B", icon: CreditCard, default: false },
          { type: "Zain Cash", last4: "1234", expiry: "", color: "#6D28D9", icon: Wallet, default: false },
        ].map((m, i) => {
          const Icon = m.icon;
          return (
            <div key={i} className="bg-card rounded-2xl p-3 border border-border/40 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${m.color}15` }}>
                  <Icon className="w-5 h-5" style={{ color: m.color }} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-foreground">{m.type} **** {m.last4}</p>
                  {m.expiry && <p className="text-[10px] text-muted-foreground">Expires {m.expiry}</p>}
                  {m.default && <Tag label={lang === "ar" ? "افتراضي" : "Default"} color="primary" />}
                </div>
                <button className="text-[11px] font-semibold text-primary">{lang === "ar" ? "تعديل" : "Edit"}</button>
              </div>
            </div>
          );
        })}
        <button className="w-full p-3 rounded-2xl border-2 border-dashed border-border text-xs font-semibold text-muted-foreground flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" /> {lang === "ar" ? "إضافة وسيلة دفع" : "Add Payment Method"}
        </button>
      </div>
    </ScreenWrapper>
  );
}
