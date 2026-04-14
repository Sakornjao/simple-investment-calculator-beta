type Props = {
  data: {
    initial: number;
    monthly: number;
    rate: number;
    years: number;
    inflation: number;
  };
  setData: (data: any) => void;
};

export default function InputForm({ data, setData }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-blue-200 mb-3">
          Initial Investment
        </label>
        <div className="relative">
          <span className="absolute left-4 top-3.5 text-blue-400 font-semibold">
            ฿
          </span>
          <input
            type="number"
            min={0}
            value={data.initial}
            onChange={(e) =>
              setData((prev: any) => ({
                ...prev,
                initial: Number(e.target.value),
              }))
            }
            className="w-full pl-8 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white placeholder:text-slate-500 leading-relaxed transition"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-blue-200 mb-3">
          Monthly Investment
        </label>
        <div className="relative">
          <span className="absolute left-4 top-3.5 text-blue-400 font-semibold">
            ฿
          </span>
          <input
            type="number"
            min={0}
            value={data.monthly}
            onChange={(e) =>
              setData((prev: any) => ({
                ...prev,
                monthly: Number(e.target.value),
              }))
            }
            className="w-full pl-8 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white placeholder:text-slate-500 leading-relaxed transition"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-blue-200 mb-3">
          Annual Return (%)
        </label>
        <div className="relative">
          <input
            type="number"
            min={0}
            max={100}
            step={0.1}
            value={data.rate}
            onChange={(e) =>
              setData((prev: any) => ({
                ...prev,
                rate: Number(e.target.value),
              }))
            }
            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white placeholder:text-slate-500 leading-relaxed transition"
          />
          <span className="absolute right-4 top-3.5 text-blue-400 font-semibold">
            %
          </span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-blue-200 mb-3">
          Time Period
        </label>
        <div className="relative">
          <input
            type="number"
            min={1}
            value={data.years}
            onChange={(e) =>
              setData((prev: any) => ({
                ...prev,
                years: Number(e.target.value),
              }))
            }
            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white placeholder:text-slate-500 leading-relaxed transition"
          />
          <span className="absolute right-4 top-3.5 text-blue-400 font-semibold text-sm">
            yrs
          </span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-blue-200 mb-3">
          Annual Inflation Rate (%)
        </label>
        <div className="relative">
          <input
            type="number"
            min={0}
            max={100}
            step={0.1}
            value={data.inflation}
            onChange={(e) =>
              setData((prev: any) => ({
                ...prev,
                inflation: Number(e.target.value),
              }))
            }
            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white placeholder:text-slate-500 leading-relaxed transition"
          />
          <span className="absolute right-4 top-3.5 text-blue-400 font-semibold">
            %
          </span>
        </div>
      </div>
    </div>
  );
}