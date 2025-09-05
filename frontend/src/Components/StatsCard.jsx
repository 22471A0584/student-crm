export default function StatsCard({ title, value, icon }) {
  return (
    <div className="bg-white p-6 shadow rounded-xl text-center">
      <div className="text-3xl">{icon}</div>
      <h3 className="text-gray-500">{title}</h3>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
