export default function NewsCard({ icon, title, description }) {
  return (
    <article className="news-card">
      <div className="news-image">
        <i className={icon}></i>
      </div>
      <div className="news-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}
