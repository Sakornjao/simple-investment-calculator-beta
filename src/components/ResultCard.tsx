export default function ResultCard({ result }: { result: number }) {
  return (
    <div className="text-center">
      <p className="text-gray-500 text-sm mb-2">
        Future Value
      </p>

      <h1 className="text-5xl font-extrabold text-purple-600">
        ฿ {result.toLocaleString()}
      </h1>

      <p className="text-xs text-gray-400 mt-2">
        Estimated return based on your inputs
      </p>
    </div>
  );
}