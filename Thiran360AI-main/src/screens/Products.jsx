import React from 'react';

const ProductsPage = ({ setPage }) => {
  const iotSolutions = [
    {
      title: '🏠 Home and Industry Automation',
      description:
        'Comprehensive automation platform enabling seamless control of lighting systems, real-time EB usage monitoring, and intelligent door lock management.',
      tags: ['Energy Monitoring', 'Smart Lighting', 'Access Control']
    },
    {
      title: '📊 Smart Monitoring System',
      description:
        'Integrated platform combining real-time energy consumption analytics with secure biometric door access and predictive maintenance alerts.',
      tags: ['Real-time Analytics', 'Predictive Alerts', 'Remote Control']
    },
    {
      title: '📍 GPS Tracking & Automation',
      description:
        'Location-intelligent automation system with geofencing capabilities, asset tracking, and automated trigger actions based on proximity.',
      tags: ['Geofencing', 'Fleet Management', 'Auto-triggers']
    }
  ];

  const webApps = [
    {
      name: 'Capture360',
      description:
        'Advanced construction site monitoring platform with AI-powered progress tracking and real-time camera feeds.',
      tags: ['AI Analytics', 'Real-time Monitoring', '3D Mapping']
    },
    {
      name: 'Ecom360',
      description:
        'Next-generation e-commerce platform with intelligent product recommendations and dynamic pricing algorithms.',
      tags: ['AI Recommendations', 'Multi-vendor', 'Analytics'],
      link: 'https://ecom.thiran360ai.com/'
    },
    {
      name: 'Shine Laptops',
      description:
        'End-to-end laptop sales and service solutions including repairs, upgrades, diagnostics, and enterprise support for all major brands.',
      tags: ['Laptop Sales', 'Repairs', 'Upgrades', 'Technical Support'],
      link: 'https://www.shinesalessupport.com/'
    },
    {
      name: 'Kovais Beauty',
      description:
        'All-in-one salon and spa management platform with online booking and customer profiles.',
      tags: ['Booking System', 'Inventory', 'Loyalty Programs'],
      link: 'https://www.kovaisbeauty.com/'
    },
    {
      name: 'Spoken Hindi Academy',
      description: 'Interactive language learning platform with live classes.',
      tags: ['Live Classes', 'Certifications'],
      link: 'https://www.raanuvaveeranspokenhindiacademy.com/'
    },
    {
      name: 'Coding Boss',
      description: 'Coding education platform with interactive IDE and automated code review.',
      tags: ['Interactive IDE', 'Code Review', 'Competitions'],
      link: 'https://codingboss.in/'
    },
    {
      name: 'MSR Automation',
      description:
        'Smart automation solutions specializing in solar panel installations and advanced CCTV surveillance systems for residential, commercial, and industrial needs.',
      tags: ['Solar Panels', 'CCTV Systems', 'Surveillance', 'Automation'],
      link: 'https://www.msrautomation.com/'
    },
    {
      name: 'Thiran POS Billing',
      description:
        'Cloud-based point of sale system with inventory management and multi-payment options.',
      tags: ['Offline Mode', 'Inventory', 'Multi-location'],
      link: 'https://pos.thiran360ai.com/'
    }
  ];

  const mobileApps = [
    {
      name: 'Ecom360 Mobile',
      description:
        'All-in-one e-commerce mobile app enabling users to browse products, place orders, manage deliveries, and track orders in real time.',
      tags: ['Product Ordering', 'Delivery Management', 'Order Tracking', 'Mobile Commerce'],
      platforms: 'iOS & Android'
    },
    {
      name: 'Kovais Beauty App',
      description:
        'Mobile salon management app enabling appointment booking and service customization.',
      tags: ['Appointment Booking', 'Loyalty Points', 'In-app Payments'],
      platforms: 'iOS & Android'
    },
    {
      name: 'Thiran Mail',
      description:
        'Secure enterprise email client with end-to-end encryption and smart inbox organization.',
      tags: ['E2E Encryption', 'Smart Inbox', 'Multi-account'],
      platforms: 'iOS & Android'
    },
    {
      name: 'Kaykar Logistics',
      description:
        'Delivery tracking app with real-time GPS location and proof of delivery capture.',
      tags: ['GPS Tracking', 'POD Capture', 'Route Optimization'],
      platforms: 'iOS & Android'
    },
    {
      name: 'Thiran POS Mobile',
      description:
        'Mobile point-of-sale solution supporting multiple payment methods and offline billing.',
      tags: ['Offline Billing', 'Barcode Scanner', 'Cloud Sync'],
      platforms: 'iOS & Android'
    },
    {
      name: 'Thiran Attendance',
      description:
        'Smart attendance management app with facial recognition and geofencing.',
      tags: ['Facial Recognition', 'Geofencing', 'Shift Management'],
      platforms: 'iOS & Android'
    }
  ];

  return (
    <div style={styles.wrapper}>
      <div className="t360-container">
        <div style={styles.heroBlock}>
          <div style={styles.topBarActions}>
            <button
              type="button"
              className="t360-btn-secondary"
              onClick={() => {
                setPage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              ← Back to Overview
            </button>
          </div>
          <span className="t360-eyebrow">Product Ecosystem</span>
          <h1 style={styles.heroTitle}>
            Enterprise &amp; <span style={styles.accentText}>Cloud Products</span>
          </h1>
          <p style={styles.heroSub}>
            Purpose-built software, IoT automation, and mobile platforms engineered by Thiran360AI.
          </p>
        </div>

        {/* IoT */}
        <section style={styles.sectionBlock}>
          <div style={styles.sectionHead}>
            <span className="t360-eyebrow">🔌 IoT Solutions</span>
            <h2 style={styles.sectionTitle}>Smart Monitoring &amp; Automation</h2>
            <p style={styles.sectionSub}>
              Enterprise-grade IoT solutions for home and industrial automation.
            </p>
          </div>

          <div style={styles.iotGrid}>
            {iotSolutions.map((item, idx) => (
              <div key={idx} className="t360-surface-card" style={styles.card}>
                <h3 style={styles.cardTitle}>{item.title}</h3>
                <p style={styles.cardDesc}>{item.description}</p>
                <div style={styles.tagGroup}>
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} style={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Corporate */}
        <section style={styles.sectionBlock}>
          <div style={styles.sectionHead}>
            <span className="t360-eyebrow">🏢 Enterprise</span>
            <h2 style={styles.sectionTitle}>Corporate &amp; Business Automation</h2>
          </div>

          <div className="t360-surface-card" style={styles.corpCard}>
            <p style={styles.cardDesc}>
              Our enterprise automation platform revolutionizes organizational workflows by centralizing
              critical business functions including advanced HR management, financial modules, and
              customer-facing features.
            </p>
            <p style={styles.cardDesc}>
              Features include automated invoicing, CRM integration, booking platforms, and
              comprehensive analytics dashboards for enhanced operational efficiency.
            </p>
            <div style={styles.tagGroup}>
              {[
                'HR Automation',
                'Financial Tools',
                'CRM Integration',
                'Booking Systems',
                'Analytics Dashboard'
              ].map((tag, idx) => (
                <span key={idx} style={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Web Apps */}
        <section style={styles.sectionBlock}>
          <div style={styles.sectionHead}>
            <span className="t360-eyebrow">🌐 Web Applications</span>
            <h2 style={styles.sectionTitle}>Cloud-Based Web Solutions</h2>
            <p style={styles.sectionSub}>
              Scalable, responsive web applications built with modern frameworks.
            </p>
          </div>

          <div style={styles.cardsGrid}>
            {webApps.map((product, idx) => (
              <div key={idx} className="t360-surface-card" style={styles.card}>
                <h3 style={styles.cardTitle}>{product.name}</h3>
                <p style={styles.cardDesc}>{product.description}</p>
                <div style={styles.tagGroup}>
                  {product.tags.map((tag, tIdx) => (
                    <span key={tIdx} style={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                {product.link && (
                  <div style={{ marginTop: '18px' }}>
                    <a
                      href={product.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="t360-btn-primary"
                      style={{ padding: '9px 16px', fontSize: '0.86rem' }}
                    >
                      View Live Demo →
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Mobile Apps */}
        <section style={styles.sectionBlock}>
          <div style={styles.sectionHead}>
            <span className="t360-eyebrow">📱 Mobile Applications</span>
            <h2 style={styles.sectionTitle}>Native &amp; Cross-Platform Mobile Solutions</h2>
            <p style={styles.sectionSub}>
              Mobile applications engineered for smooth performance and reliability.
            </p>
          </div>

          <div style={styles.cardsGrid}>
            {mobileApps.map((product, idx) => (
              <div key={idx} className="t360-surface-card" style={styles.card}>
                <div style={styles.cardTopRow}>
                  <h3 style={styles.cardTitle}>{product.name}</h3>
                  <span style={styles.platformChip}>{product.platforms}</span>
                </div>
                <p style={styles.cardDesc}>{product.description}</p>
                <div style={styles.tagGroup}>
                  {product.tags.map((tag, tIdx) => (
                    <span key={tIdx} style={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    padding: '48px 0 88px',
    backgroundColor: '#f8fafc',
    minHeight: '100vh'
  },
  topBarActions: {
    marginBottom: '24px',
    display: 'flex',
    justifyContent: 'flex-start'
  },
  heroBlock: {
    paddingBottom: '48px',
    borderBottom: '1px solid #e2e8f0',
    marginBottom: '56px'
  },
  heroTitle: {
    marginTop: '14px',
    fontSize: 'clamp(2.1rem, 4vw, 3.2rem)',
    fontWeight: 800,
    color: '#0f172a'
  },
  accentText: {
    color: '#0f766e'
  },
  heroSub: {
    marginTop: '12px',
    fontSize: '1.05rem',
    color: '#475569',
    maxWidth: '640px'
  },
  sectionBlock: {
    marginBottom: '68px'
  },
  sectionHead: {
    marginBottom: '28px'
  },
  sectionTitle: {
    marginTop: '10px',
    fontSize: '1.75rem',
    fontWeight: 800,
    color: '#0f172a'
  },
  sectionSub: {
    marginTop: '6px',
    color: '#475569',
    fontSize: '0.98rem'
  },
  iotGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '22px'
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
    gap: '22px'
  },
  corpCard: {
    padding: '32px'
  },
  card: {
    padding: '26px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  cardTopRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '12px'
  },
  cardTitle: {
    fontSize: '1.18rem',
    fontWeight: 700,
    color: '#0f172a',
    marginBottom: '10px'
  },
  cardDesc: {
    fontSize: '0.94rem',
    lineHeight: 1.65,
    color: '#475569',
    marginBottom: '12px'
  },
  platformChip: {
    backgroundColor: '#ecfdf5',
    color: '#0f766e',
    border: '1px solid #a7f3d0',
    padding: '4px 10px',
    borderRadius: '999px',
    fontSize: '0.75rem',
    fontWeight: 700,
    whiteSpace: 'nowrap'
  },
  tagGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '8px'
  },
  tag: {
    backgroundColor: '#f1f5f9',
    color: '#334155',
    border: '1px solid #e2e8f0',
    padding: '4px 10px',
    borderRadius: '999px',
    fontSize: '0.78rem',
    fontWeight: 600
  }
};

export default ProductsPage;