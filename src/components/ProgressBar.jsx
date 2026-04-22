const ProgressBar = ({ label, total, value, color = "indigo" }) => {
  const percent = total === 0 ? 0 : Math.round((value / total) * 100);
  const colorMap = {
    indigo: "bg-indigo-500",
    green: "bg-green-500",
    blue: "bg-blue-500",
    yellow: "bg-yellow-500",
    pink: "bg-pink-500",
    orange: "bg-orange-500",
    purple: "bg-purple-500",
  };
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-gray-500 dark:text-gray-400">
          {value}/{total} ({percent}%)
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div
          className={`${colorMap[color]} h-2 rounded-full transition-all duration-500`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
