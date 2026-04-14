const API_KEY = import.meta.env.VITE_ALPHA_API_KEY;

export interface Stock {
    symbol: string;
    name: string;
}

// Get list of popular US stocks (using a public endpoint)
export async function getUSStocks(): Promise<Stock[]> {
    try {
        // Option 1: Use IEX Cloud free tier (requires registration)
        const iexToken = import.meta.env.VITE_IEX_TOKEN;
        if (iexToken) {
            const res = await fetch(
                `https://cloud.iexapis.com/stable/ref-data/daily-list/symbol-dir?token=${iexToken}`
            );
            if (res.ok) {
                const data = await res.json();
                return data.slice(0, 500).map((stock: any) => ({
                    symbol: stock.symbol,
                    name: stock.name,
                }));
            }
        }

        // Option 2: Fallback to curated list of popular US stocks
        return getPopularUSStocks();
    } catch (error) {
        console.error("Error fetching US stocks:", error);
        return getPopularUSStocks();
    }
}

// Fallback list of popular US stocks
function getPopularUSStocks(): Stock[] {
    return [
        // Market Indices
        { symbol: "^GSPC", name: "S&P 500" },
        { symbol: "^IXIC", name: "Nasdaq Composite" },
        { symbol: "^DJI", name: "Dow Jones Industrial" },
        { symbol: "^RUI", name: "Russell 2000" },
        { symbol: "^VIX", name: "VIX Volatility Index" },

        // Tech Giants
        { symbol: "AAPL", name: "Apple Inc." },
        { symbol: "MSFT", name: "Microsoft Corporation" },
        { symbol: "GOOGL", name: "Alphabet Inc." },
        { symbol: "AMZN", name: "Amazon.com Inc." },
        { symbol: "META", name: "Meta Platforms" },
        { symbol: "NVDA", name: "NVIDIA Corporation" },
        { symbol: "TSLA", name: "Tesla Inc." },
        { symbol: "NFLX", name: "Netflix Inc." },
        { symbol: "PYPL", name: "PayPal Holdings" },
        { symbol: "ADBE", name: "Adobe Inc." },
        
        // Semiconductors
        { symbol: "INTC", name: "Intel Corporation" },
        { symbol: "AMD", name: "Advanced Micro Devices" },
        { symbol: "NVDA", name: "NVIDIA Corporation" },
        { symbol: "QCOM", name: "Qualcomm" },
        { symbol: "AVGO", name: "Broadcom" },
        { symbol: "MU", name: "Micron Technology" },
        { symbol: "ASML", name: "ASML Holding" },
        { symbol: "TSM", name: "Taiwan Semiconductor Manufacturing" },
        { symbol: "LRCX", name: "Lam Research" },
        { symbol: "KLAC", name: "KLA Corporation" },
        { symbol: "SNPS", name: "Synopsys" },
        { symbol: "CDNS", name: "Cadence Design Systems" },
        { symbol: "NXPI", name: "NXP Semiconductors" },
        { symbol: "ON", name: "ON Semiconductor" },
        { symbol: "WDC", name: "Western Digital (SanDisk)" },
        { symbol: "SKX", name: "SK Hynix" },
        
        // Finance & Banking
        { symbol: "JPM", name: "JPMorgan Chase" },
        { symbol: "BAC", name: "Bank of America" },
        { symbol: "WFC", name: "Wells Fargo" },
        { symbol: "GS", name: "Goldman Sachs" },
        { symbol: "MS", name: "Morgan Stanley" },
        { symbol: "C", name: "Citigroup" },
        { symbol: "BLK", name: "BlackRock" },
        { symbol: "SCHW", name: "Schwab (Charles)" },
        
        // Healthcare & Pharma
        { symbol: "JNJ", name: "Johnson & Johnson" },
        { symbol: "UNH", name: "UnitedHealth Group" },
        { symbol: "PFE", name: "Pfizer" },
        { symbol: "ABBV", name: "AbbVie" },
        { symbol: "MRK", name: "Merck" },
        { symbol: "LLY", name: "Eli Lilly" },
        { symbol: "AMGN", name: "Amgen" },
        { symbol: "GILD", name: "Gilead Sciences" },
        
        // Energy
        { symbol: "XOM", name: "ExxonMobil" },
        { symbol: "CVX", name: "Chevron" },
        { symbol: "COP", name: "ConocoPhillips" },
        { symbol: "MPC", name: "Marathon Petroleum" },
        
        // Consumer Goods & Retail
        { symbol: "WMT", name: "Walmart" },
        { symbol: "KO", name: "Coca-Cola" },
        { symbol: "PEP", name: "PepsiCo" },
        { symbol: "MCD", name: "McDonald's" },
        { symbol: "HD", name: "Home Depot" },
        { symbol: "COST", name: "Costco" },
        { symbol: "TGT", name: "Target" },
        { symbol: "NKE", name: "Nike" },
        
        // Manufacturing & Industrial
        { symbol: "BA", name: "Boeing" },
        { symbol: "CAT", name: "Caterpillar" },
        { symbol: "GE", name: "General Electric" },
        { symbol: "MMM", name: "3M Company" },
        { symbol: "HON", name: "Honeywell" },
        
        // Real Estate & Transportation
        { symbol: "SPG", name: "Simon Property Group" },
        { symbol: "DLR", name: "Digital Realty" },
        { symbol: "UPS", name: "United Parcel Service" },
        { symbol: "FDX", name: "FedEx" },
        
        // Communications & Media
        { symbol: "DIS", name: "Walt Disney" },
        { symbol: "CMCSA", name: "Comcast" },
        { symbol: "VZ", name: "Verizon" },
        { symbol: "T", name: "AT&T" },
    ];
}

export async function getStockReturn(symbol: string) {
    const res = await fetch(
        `https://www.alphavantage.co/query?function=TIME_SERIES_MONTHLY&symbol=${symbol}&apikey=${API_KEY}`
    );

    const data = await res.json();

    const series = data["Monthly Time Series"];
    const dates = Object.keys(series).slice(0, 12);

    let returns: number[] = [];

    for (let i = 1; i < dates.length; i++) {
        const prev = parseFloat(series[dates[i]]["4. close"]);
        const curr = parseFloat(series[dates[i - 1]]["4. close"]);

        const r = ((curr - prev) / prev) * 100;
        returns.push(r);
    }

    const avg =
        returns.reduce((a, b) => a + b, 0) / returns.length;

    return avg.toFixed(2);
}