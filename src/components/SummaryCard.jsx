const SummaryCard = ({ title, value, color }) => {
  return (
    <div
      className={`p-5 rounded-lg text-center shadow-sm ${color}`}
    >
      <h2 className="text-gray-600">{title}</h2>
      <p className="text-xl font-semibold mt-2">{value}</p>
    </div>
  );
};

export default SummaryCard;