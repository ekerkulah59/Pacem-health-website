'use client';

import { useState, useEffect, useRef } from 'react';

export default function MetricCard({ number, description }) {
  const [displayNumber, setDisplayNumber] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateCounter();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  const animateCounter = () => {
    const target = parseFloat(number.replace(/[^0-9.]/g, ''));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }

      if (number.includes('$') && number.includes('M')) {
        setDisplayNumber(`$${(current / 1000000).toFixed(1)}M+`);
      } else if (number.includes('K')) {
        setDisplayNumber(`${(current / 1000).toFixed(0)}K`);
      } else if (number.includes('+')) {
        setDisplayNumber(`${Math.floor(current)}+`);
      } else {
        setDisplayNumber(Math.floor(current).toLocaleString());
      }
    }, 16);
  };

  return (
    <div ref={ref} className="metric-card">
      <div className="metric-number">
        {isVisible ? displayNumber : number}
      </div>
      <div className="metric-description">{description}</div>
    </div>
  );
}
