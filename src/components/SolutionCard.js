export default function SolutionCard({ icon, title }) {
  return (
    <div className="solution-card">
      <div className="solution-icon">
        <i className={icon}></i>
      </div>
      <h3>{title}</h3>
    </div>
  );
}
