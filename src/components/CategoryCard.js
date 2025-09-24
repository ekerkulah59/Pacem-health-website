import Link from 'next/link';

export default function CategoryCard({ icon, title, description, features, ctaText, ctaLink, className = "" }) {
  return (
    <div className={`category-card ${className}`} style={{ 
      background: 'white', 
      borderRadius: '16px', 
      padding: '32px', 
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)', 
      border: '1px solid rgba(0, 0, 0, 0.05)',
      transition: 'all 0.3s ease'
    }}>
      <div className="category-icon" style={{ 
        width: '64px', 
        height: '64px', 
        background: 'linear-gradient(135deg, #8b5cf6, #a855f7)', 
        borderRadius: '16px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        color: 'white', 
        fontSize: '24px', 
        marginBottom: '24px' 
      }}>
        <i className={icon}></i>
      </div>
      <div className="category-content">
        <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
          {title}
        </h3>
        <p style={{ color: '#6b7280', lineHeight: '1.6', marginBottom: '24px' }}>
          {description}
        </p>
        {features && (
          <ul className="category-features" style={{ listStyle: 'none', padding: '0', marginBottom: '24px' }}>
            {features.map((feature, index) => (
              <li key={index} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                marginBottom: '8px', 
                fontSize: '0.9rem', 
                color: '#4b5563' 
              }}>
                <i className="fas fa-check" style={{ color: '#10b981' }}></i> {feature}
              </li>
            ))}
          </ul>
        )}
      </div>
      {ctaText && ctaLink && (
        <Link href={ctaLink} className="category-cta" style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '8px', 
          background: '#8b5cf6', 
          color: 'white', 
          padding: '12px 24px', 
          borderRadius: '8px', 
          textDecoration: 'none', 
          fontWeight: '500', 
          transition: 'all 0.3s ease' 
        }}>
          {ctaText} <i className="fas fa-arrow-right"></i>
        </Link>
      )}
    </div>
  );
}
