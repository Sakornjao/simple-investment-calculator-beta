import { useState } from "react";
import InputForm from "../components/InputForm";
import Chart from "../components/Chart";
import StockSelector from "../components/StockSelector";
import {
  calculateFutureValue,
  generateYearlyData,
  calculateInflationAdjustedValue,
  calculateRealReturn,
} from "../utils/calculate";

export default function Home() {
  const [data, setData] = useState({
    initial: 10000,
    monthly: 1000,
    rate: 8,
    years: 10,
    inflation: 3,
  });

  const result = calculateFutureValue(
    data.initial,
    data.monthly,
    data.rate,
    data.years
  );

  const chartData = generateYearlyData(
    data.initial,
    data.monthly,
    data.rate,
    data.years
  );

  const invested = data.initial + data.monthly * data.years * 12;
  const profit = result - invested;

  const inflationAdjustedValue = calculateInflationAdjustedValue(
    result,
    data.inflation,
    data.years
  );
  const realProfit = inflationAdjustedValue - invested;
  const realReturn = calculateRealReturn(data.rate, data.inflation);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 border-b border-slate-700/50 shadow-lg backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">📊</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">
                  InvestHub
                </h1>
                <p className="text-sm text-blue-200">
                  Smart Investment Planning
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="px-6 py-2 text-sm font-medium text-blue-100 hover:text-white transition">
                Docs
              </button>
              <button className="px-6 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-lg transition shadow-lg">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-8 py-16">
        <div className="mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Investment Calculator
          </h2>
          <p className="text-lg text-blue-100 leading-relaxed max-w-2xl">
            Model your investment growth and see projections over time with inflation-adjusted returns
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Controls */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-2xl p-8 sticky top-8">
              <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                <span className="w-1 h-6 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full"></span>
                Parameters
              </h3>

              <div className="mb-8 pb-8 border-b border-slate-700/50">
                <label className="text-sm font-semibold text-blue-200 mb-3 block">
                  Select Stock / Index
                </label>
                <StockSelector
                  setRate={(r) =>
                    setData((prev) => ({ ...prev, rate: r }))
                  }
                />
              </div>

              <InputForm data={data} setData={setData} />
            </div>
          </div>

          {/* Main Content - Results */}
          <div className="lg:col-span-3 space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-3 gap-6">
              <div className="group relative bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl border border-blue-400/50 shadow-2xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-default">
                <div className="absolute inset-0 bg-white/5 rounded-2xl opacity-0 group-hover:opacity-100 transition"></div>
                <div className="relative">
                  <p className="text-sm font-semibold text-blue-100 mb-4">
                    Future Value
                  </p>
                  <p className="text-5xl font-bold text-white mb-4">
                    ฿{result.toLocaleString()}
                  </p>
                  <div className="h-1 w-12 bg-blue-300/50 rounded-full mb-4"></div>
                  <p className="text-sm text-blue-100">
                    In {data.years} years (nominal)
                  </p>
                </div>
              </div>

              <div className="group relative bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl border border-purple-400/50 shadow-2xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-default">
                <div className="absolute inset-0 bg-white/5 rounded-2xl opacity-0 group-hover:opacity-100 transition"></div>
                <div className="relative">
                  <p className="text-sm font-semibold text-purple-100 mb-4">
                    Real Value (Inflation-Adjusted)
                  </p>
                  <p className="text-5xl font-bold text-white mb-4">
                    ฿{Math.round(inflationAdjustedValue).toLocaleString()}
                  </p>
                  <div className="h-1 w-12 bg-purple-300/50 rounded-full mb-4"></div>
                  <p className="text-sm text-purple-100">
                    At {data.inflation}% inflation rate
                  </p>
                </div>
              </div>

              <div className={`group relative bg-gradient-to-br ${
                realReturn >= 0 
                  ? "from-emerald-500 to-emerald-600" 
                  : "from-red-500 to-red-600"
              } rounded-2xl border ${
                realReturn >= 0 
                  ? "border-emerald-400/50" 
                  : "border-red-400/50"
              } shadow-2xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-default`}>
                <div className="absolute inset-0 bg-white/5 rounded-2xl opacity-0 group-hover:opacity-100 transition"></div>
                <div className="relative">
                  <p className="text-sm font-semibold text-white/80 mb-4">
                    Real Return Rate
                  </p>
                  <p className="text-5xl font-bold text-white mb-4">
                    {realReturn.toFixed(2)}%
                  </p>
                  <div className={`h-1 w-12 rounded-full mb-4 ${
                    realReturn >= 0 
                      ? "bg-emerald-300/50" 
                      : "bg-red-300/50"
                  }`}></div>
                  <p className="text-sm text-white/80">
                    Actual return after inflation
                  </p>
                </div>
              </div>
            </div>

            {/* Chart Section */}
            <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-2xl p-10">
              <div className="mb-10">
                <h3 className="text-2xl font-bold text-white mb-3">
                  Growth Projection Over Time
                </h3>
                <p className="text-base text-blue-100">
                  Watch your investment grow year by year
                </p>
              </div>
              <div className="bg-slate-900/50 rounded-xl p-6">
                <Chart data={chartData} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}