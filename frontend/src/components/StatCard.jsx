

function StatCard({ title, count, icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-card-info">
        <p>{title}</p>
        <h2>{count}</h2>
      </div>

      <div
        className="stat-card-icon"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>
    </div>
  );
}

export default StatCard;
