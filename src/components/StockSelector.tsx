import { useState, useEffect } from "react";
import type { Stock } from "../utils/api";
import { getStockReturn, getUSStocks } from "../utils/api";

type Props = {
    setRate: (rate: number) => void;
};

export default function StockSelector({ setRate }: Props) {
    const [stocks, setStocks] = useState<Stock[]>([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    // Load stocks on component mount
    useEffect(() => {
        const loadStocks = async () => {
            setLoading(true);
            const data = await getUSStocks();
            setStocks(data);
            setLoading(false);
        };
        loadStocks();
    }, []);

    const filteredStocks = stocks.filter(
        (stock) =>
            stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
            stock.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleChange = async (symbol: string) => {
        setSelected(symbol);
        setSearchTerm("");

        if (!symbol) return;

        try {
            setLoading(true);
            const rate = await getStockReturn(symbol);

            if (!rate || isNaN(Number(rate))) {
                throw new Error("Invalid rate");
            }

            setRate(Number(rate));
        } catch (err) {
            console.error(err);
            alert("Failed to fetch stock data");
        } finally {
            setLoading(false);
        }
    };

    const selectedStock = stocks.find((s) => s.symbol === selected);

    return (
        <div>
            <div className="space-y-3">
                {/* Search Input */}
                <input
                    type="text"
                    placeholder="Search stocks (e.g. AAPL, Apple)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-white placeholder:text-slate-400 transition"
                />

                {/* Dropdown Display */}
                {searchTerm ? (
                    <div className="max-h-64 overflow-y-auto border border-slate-600/50 rounded-lg bg-slate-700/50 backdrop-blur-sm">
                        {filteredStocks.length > 0 ? (
                            filteredStocks.map((stock) => (
                                <button
                                    key={stock.symbol}
                                    onClick={() => handleChange(stock.symbol)}
                                    className="w-full text-left px-4 py-3 hover:bg-blue-500/20 transition border-b border-slate-600/30 last:border-b-0 text-white"
                                >
                                    <p className="font-semibold text-blue-300">
                                        {stock.symbol}
                                    </p>
                                    <p className="text-xs text-blue-200/70">
                                        {stock.name}
                                    </p>
                                </button>
                            ))
                        ) : (
                            <p className="px-4 py-4 text-sm text-slate-400 text-center">
                                No stocks found
                            </p>
                        )}
                    </div>
                ) : (
                    <div className="border border-slate-600/50 rounded-lg p-4 bg-slate-700/50">
                        {selectedStock ? (
                            <p className="text-sm">
                                <span className="font-semibold text-blue-300">
                                    {selectedStock.symbol}
                                </span>{" "}
                                <span className="text-blue-200">- {selectedStock.name}</span>
                            </p>
                        ) : (
                            <p className="text-sm text-blue-200/70">
                                Type to search stocks...
                            </p>
                        )}
                    </div>
                )}

                {loading && (
                    <p className="text-xs text-blue-200 animate-pulse">
                        Loading data...
                    </p>
                )}
            </div>
        </div>
    );
}