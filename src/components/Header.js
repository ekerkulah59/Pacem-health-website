'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="top-bar">
        <div className="container">
          <nav className="top-nav">
            <Link href="/careers">Careers</Link>
            <Link href="/news">News</Link>
            <Link href="/suppliers">Suppliers</Link>
            <Link href="/contact">Contact us</Link>
          </nav>
          <div className="utility-icons">
            <button className="icon-btn" aria-label="Search">
              <i className="fas fa-search"></i>
            </button>
            <button className="icon-btn" aria-label="Profile">
              <i className="fas fa-user"></i>
            </button>
            <button className="icon-btn" aria-label="Cart">
              <i className="fas fa-shopping-cart"></i>
            </button>
          </div>
        </div>
      </div>
      <div className="main-nav-container">
        <div className="container">
          <div className="main-nav">
            <div className="logo">
              <Link href="/">Pacem Health</Link>
            </div>
            <nav className="desktop-nav">
              <Link href="/products" className="nav-link">Products</Link>
              <Link href="/services" className="nav-link">Services</Link>
              <Link href="/support" className="nav-link">Support</Link>
              <Link href="/shop" className="nav-link">Shop</Link>
              <Link href="/about" className="nav-link">About</Link>
            </nav>
            <button 
              className="mobile-menu-toggle" 
              aria-label="Toggle mobile menu"
              onClick={toggleMobileMenu}
            >
              <span 
                className="hamburger-line" 
                style={{
                  transform: isMobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'
                }}
              ></span>
              <span 
                className="hamburger-line" 
                style={{
                  opacity: isMobileMenuOpen ? '0' : '1'
                }}
              ></span>
              <span 
                className="hamburger-line" 
                style={{
                  transform: isMobileMenuOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none'
                }}
              ></span>
            </button>
          </div>
          <nav className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
            <Link href="/products" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Products</Link>
            <Link href="/services" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
            <Link href="/support" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Support</Link>
            <Link href="/shop" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
            <Link href="/about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
