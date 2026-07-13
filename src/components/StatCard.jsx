import "./StatCard.css";

function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-header">
        <h6>{title}</h6>
        <span style={{ color }}>{icon}</span>
      </div>

      <h2 style={{ color }}>{value}</h2>
    </div>
  );
}

export default StatCard;