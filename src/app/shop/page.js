'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

function StatCounter({ target, label, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000; // Animation duration in ms
    const steps = 60; // Number of animation steps
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="shop-stat">
      <span className="shop-stat-number">{count}{suffix}</span>
      <span className="shop-stat-label">{label}</span>
    </div>
  );
}

export default function Shop() {
  return (
    <main>
      {/* Shop Hero Section */}
      <section className="shop-hero">
        <div className="shop-hero-content">
          <h1>Shop Pacem Health Solutions</h1>
          <p>Discover our comprehensive marketplace of healthcare solutions, training resources, and equipment designed to strengthen health systems across Africa and beyond.</p>
          
          <div className="shop-stats">
            <StatCounter target={2500} label="Products Available" />
            <StatCounter target={15} label="Countries Served" />
            <StatCounter target={98} label="% Customer Satisfaction" suffix="%" />
            <StatCounter target={24} label="Hour Support" />
          </div>
        </div>
      </section>

      {/* Shop Categories */}
      <section className="shop-categories">
        <div className="shop-categories-container">
          <h2>Shop by Category</h2>
          <p className="shop-categories-subtitle">Explore our comprehensive range of healthcare solutions, training resources, and equipment tailored for African health systems.</p>
          
          <div className="categories-grid">
            {/* Training Kits & Simulation Tools */}
            <div className="category-card">
              <div className="category-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3>Training Kits & Simulation Tools</h3>
              <p>Comprehensive training equipment and simulation tools designed to build healthcare capacity and improve clinical skills.</p>
              <ul className="category-features">
                <li><i className="fas fa-check"></i> Medical simulation mannequins</li>
                <li><i className="fas fa-check"></i> Skills training kits</li>
                <li><i className="fas fa-check"></i> Educational resources</li>
                <li><i className="fas fa-check"></i> Hands-on learning tools</li>
              </ul>
              <Link href="/support/education-training" className="category-cta">
                Explore Training Tools <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            {/* Certifications & Career Advancement */}
            <div className="category-card">
              <div className="category-icon">
                <i className="fas fa-certificate"></i>
              </div>
              <h3>Certifications & Career Advancement</h3>
              <p>Professional certification programs and career development resources to advance healthcare careers across Africa.</p>
              <ul className="category-features">
                <li><i className="fas fa-check"></i> Professional certifications</li>
                <li><i className="fas fa-check"></i> Continuing education</li>
                <li><i className="fas fa-check"></i> Career development programs</li>
                <li><i className="fas fa-check"></i> Skills assessment tools</li>
              </ul>
              <Link href="/support/education-training" className="category-cta">
                View Certifications <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            {/* Parts & Accessories */}
            <div className="category-card">
              <div className="category-icon">
                <i className="fas fa-cogs"></i>
              </div>
              <h3>Parts & Accessories</h3>
              <p>Genuine replacement parts, accessories, and consumables to keep your medical equipment running at peak performance.</p>
              <ul className="category-features">
                <li><i className="fas fa-check"></i> Genuine replacement parts</li>
                <li><i className="fas fa-check"></i> Medical accessories</li>
                <li><i className="fas fa-check"></i> Consumables & supplies</li>
                <li><i className="fas fa-check"></i> Maintenance kits</li>
              </ul>
              <Link href="/products" className="category-cta">
                Browse Parts <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            {/* Cold Chain & Transport Supplies */}
            <div className="category-card">
              <div className="category-icon">
                <i className="fas fa-thermometer-half"></i>
              </div>
              <h3>Cold Chain & Transport Supplies</h3>
              <p>Temperature-controlled storage and transport solutions to maintain the integrity of vaccines and medical supplies.</p>
              <ul className="category-features">
                <li><i className="fas fa-check"></i> Cold storage equipment</li>
                <li><i className="fas fa-check"></i> Transport containers</li>
                <li><i className="fas fa-check"></i> Temperature monitoring</li>
                <li><i className="fas fa-check"></i> Logistics solutions</li>
              </ul>
              <Link href="/services" className="category-cta">
                Explore Cold Chain <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            {/* Digital Health & Data Tools */}
            <div className="category-card">
              <div className="category-icon">
                <i className="fas fa-laptop-medical"></i>
              </div>
              <h3>Digital Health & Data Tools</h3>
              <p>Cutting-edge digital health platforms, data analytics tools, and software solutions for modern healthcare delivery.</p>
              <ul className="category-features">
                <li><i className="fas fa-check"></i> Digital health platforms</li>
                <li><i className="fas fa-check"></i> Data analytics tools</li>
                <li><i className="fas fa-check"></i> EHR systems</li>
                <li><i className="fas fa-check"></i> Telemedicine solutions</li>
              </ul>
              <Link href="/services/digital-health" className="category-cta">
                View Digital Tools <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            {/* Refurbished Equipment */}
            <div className="category-card">
              <div className="category-icon">
                <i className="fas fa-recycle"></i>
              </div>
              <h3>Refurbished Equipment</h3>
              <p>Certified refurbished medical equipment offering quality healthcare solutions at accessible prices for all facilities.</p>
              <ul className="category-features">
                <li><i className="fas fa-check"></i> Certified refurbished equipment</li>
                <li><i className="fas fa-check"></i> Quality assurance testing</li>
                <li><i className="fas fa-check"></i> Warranty coverage</li>
                <li><i className="fas fa-check"></i> Cost-effective solutions</li>
              </ul>
              <Link href="/products" className="category-cta">
                Browse Refurbished <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="shop-cta-section">
        <div className="shop-cta-container">
          <h2>Ready to Transform Your Healthcare System?</h2>
          <p>Get personalized recommendations and quotes for your healthcare facility&apos;s specific needs. Our experts are ready to help you find the right solutions.</p>
          <div className="cta-buttons">
            <Link href="/support/contact-support" className="cta-primary">
              Request a Quote <i className="fas fa-arrow-right"></i>
            </Link>
            <Link href="/support" className="cta-secondary">
              Get Expert Support <i className="fas fa-headset"></i>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
