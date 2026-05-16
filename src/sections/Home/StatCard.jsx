import "./StatCard.css";

export default function StatCard({ value, label }) {
  return (
    <div className="statCard">
      <p className="statCard_value">{value}</p>
      <p className="statCard_label">{label}</p>
    </div>
  );
}
