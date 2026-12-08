import React, { useState, useRef, useEffect } from 'react';
import ProductsPage from './Products';
import Chatbot from './Bot';

const Counter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);
  return <span>{count}</span>;
};

const SideNav = ({ isOpen, onClose, setPage, scrollToSection }) => {
  const servicesItems = [
    { type: 'section', section: 'services', title: '➢ Web Development' },
    { type: 'section', section: 'services', title: '➢ Mobile Apps' },
    { type: 'section', section: 'services', title: '➢ IoT Solutions' },
    { type: 'section', section: 'services', title: '➢ Backend & DevOps' },
    { type: 'section', section: 'services', title: '➢ Digital Marketing' }
  ];

  const productsItems = [
    { type: 'page', page: 'products', title: '➢ All Products' },
    { type: 'page', page: 'products', title: '➢ AI Solutions' },
    { type: 'page', page: 'products', title: '➢ Enterprise Software' },
    { type: 'page', page: 'products', title: '➢ SaaS Products' }
  ];

  return (
    <>
      {isOpen && <div style={styles.sideNavOverlay} onClick={onClose} />}
      <div
        style={{
          ...styles.sideNav,
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)'
        }}
      >
        <div style={styles.sideNavHeader}>
          <div style={styles.brandLockup}>
            <img src="/Thiran360Ai.png" alt="Thiran360AI" style={{ height: '32px', width: 'auto' }} />
            <span style={styles.sideNavBrandText}>Thiran360AI</span>
          </div>
          <button type="button" style={styles.sideNavClose} onClick={onClose} aria-label="Close menu">
            ✕
          </button>
        </div>

        <div style={styles.sideNavContent}>
          <button
            type="button"
            style={styles.sideNavItem}
            onClick={() => {
              setPage('home');
              setTimeout(() => scrollToSection('home'), 60);
              onClose();
            }}
          >
            Home
          </button>

          <button
            type="button"
            style={styles.sideNavItem}
            onClick={() => {
              setPage('home');
              setTimeout(() => scrollToSection('about'), 60);
              onClose();
            }}
          >
            About
          </button>

          <div style={styles.sideNavDropdown}>
            <div style={styles.sideNavDropdownTitle}>Services</div>
            {servicesItems.map((item, index) => (
              <button
                key={index}
                type="button"
                style={styles.sideNavDropdownItem}
                onClick={() => {
                  if (item.type === 'section') {
                    setPage('home');
                    setTimeout(() => scrollToSection(item.section), 100);
                  }
                  onClose();
                }}
              >
                {item.title}
              </button>
            ))}
          </div>

          <button
            type="button"
            style={styles.sideNavItem}
            onClick={() => {
              setPage('home');
              setTimeout(() => scrollToSection('clients'), 60);
              onClose();
            }}
          >
            Clients
          </button>

          <div style={styles.sideNavDropdown}>
            <div style={styles.sideNavDropdownTitle}>Products</div>
            {productsItems.map((item, index) => (
              <button
                key={index}
                type="button"
                style={styles.sideNavDropdownItem}
                onClick={() => {
                  if (item.type === 'page') {
                    setPage(item.page);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                  onClose();
                }}
              >
                {item.title}
              </button>
            ))}
          </div>

          <button
            type="button"
            style={styles.sideNavItem}
            onClick={() => {
              setPage('home');
              setTimeout(() => scrollToSection('contact'), 60);
              onClose();
            }}
          >
            Contact
          </button>
        </div>
      </div>
    </>
  );
};

const NavDropdown = ({ title, items, setPage, scrollToSection, className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 200);
  };

  const isActive = className && className.includes('active');

  return (
    <div
      style={styles.dropdownContainer}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        style={{
          ...styles.navLinkBtn,
          color: isActive ? '#0369a1' : '#0f172a',
          backgroundColor: isActive ? '#e0f2fe' : 'transparent'
        }}
      >
        <span>{title}</span>
        <span style={{ fontSize: '0.7rem', opacity: 0.75 }}>▾</span>
      </button>

      {isOpen && (
        <div style={styles.dropdownMenu}>
          {items.map((item, index) => (
            <button
              key={index}
              type="button"
              style={styles.dropdownItem}
              onClick={() => {
                if (item.type === 'page') {
                  setPage(item.page);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else if (item.type === 'section') {
                  setPage('home');
                  setTimeout(() => scrollToSection(item.section), 100);
                }
                setIsOpen(false);
              }}
            >
              {item.icon && <span style={styles.dropdownIcon}>{item.icon}</span>}
              <span style={{ textAlign: 'left' }}>
                <span style={styles.dropdownItemTitle}>{item.title}</span>
                {item.description && (
                  <span style={styles.dropdownItemDesc}>{item.description}</span>
                )}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const Navbar = ({ setPage, scrollToSection, activeSection, page }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const servicesItems = [
    { type: 'section', section: 'services', title: 'Web Development', description: 'Responsive web applications', icon: '🌐' },
    { type: 'section', section: 'services', title: 'Mobile Apps', description: 'Cross-platform mobile solutions', icon: '📱' },
    { type: 'section', section: 'services', title: 'IoT Solutions', description: 'Smart connected systems', icon: '📡' },
    { type: 'section', section: 'services', title: 'Backend & DevOps', description: 'Scalable infrastructure', icon: '⚙️' },
    { type: 'section', section: 'services', title: 'Digital Marketing', description: 'Data-driven strategies', icon: '📊' }
  ];

  const productsItems = [
    { type: 'page', page: 'products', title: 'All Products', description: 'Complete portfolio', icon: '📦' },
    { type: 'page', page: 'products', title: 'AI Solutions', description: 'Intelligent systems', icon: '🤖' },
    { type: 'page', page: 'products', title: 'Enterprise Software', description: 'Business solutions', icon: '🏢' },
    { type: 'page', page: 'products', title: 'SaaS Products', description: 'Cloud-based services', icon: '☁️' }
  ];

  const getNavItemStyle = (section) => {
    const isActive = activeSection === section;
    return {
      ...styles.navLinkBtn,
      color: isActive ? '#0369a1' : '#0f172a',
      backgroundColor: isActive ? '#e0f2fe' : 'transparent'
    };
  };

  return (
    <>
      <header
        style={{
          ...styles.nav,
          boxShadow: scrolled
            ? '0 12px 32px rgba(2, 132, 199, 0.22)'
            : '0 6px 20px rgba(2, 132, 199, 0.12)'
        }}
      >
        <div style={styles.headerInner}>
          <button
            type="button"
            style={styles.logo}
            onClick={() => {
              setPage('home');
              scrollToSection('home');
            }}
          >
            <img src="/Thiran360Ai.png" alt="Thiran360Ai Logo" style={styles.logoImg1} />
            <img src="/Thiran360.png" alt="Thiran360 Logo" style={styles.logoImgWhite} />
          </button>

          <div className="t360-desktop-nav" style={styles.navLinks}>
            <button
              type="button"
              style={getNavItemStyle('home')}
              onClick={() => {
                setPage('home');
                scrollToSection('home');
              }}
            >
              Home
            </button>

            <button
              type="button"
              style={getNavItemStyle('about')}
              onClick={() => {
                setPage('home');
                scrollToSection('about');
              }}
            >
              About
            </button>

            <NavDropdown
              title="Services"
              items={servicesItems}
              setPage={setPage}
              scrollToSection={scrollToSection}
              className={activeSection === 'services' ? 'nav-item active' : 'nav-item'}
            />

            <button
              type="button"
              style={getNavItemStyle('clients')}
              onClick={() => {
                setPage('home');
                scrollToSection('clients');
              }}
            >
              Clients
            </button>

            <NavDropdown
              title="Products"
              items={productsItems}
              setPage={setPage}
              scrollToSection={scrollToSection}
              className={page === 'products' || activeSection === 'products' ? 'nav-item active' : 'nav-item'}
            />

            <button
              type="button"
              style={getNavItemStyle('contact')}
              onClick={() => {
                setPage('home');
                scrollToSection('contact');
              }}
            >
              Contact
            </button>
          </div>

          <div style={styles.headerActions}>
            <button
              type="button"
              className="t360-btn-primary t360-desktop-nav"
              style={styles.headerCta}
              onClick={() => {
                setPage('home');
                setTimeout(() => scrollToSection('contact'), 80);
              }}
            >
              Start a Project
            </button>

            <button
              type="button"
              className="t360-mobile-trigger"
              style={styles.mobileMenuButton}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <SideNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        setPage={setPage}
        scrollToSection={scrollToSection}
      />
    </>
  );
};

const FAQItem = ({ question, answer, isOpen, onClick }) => (
  <div style={styles.faqItem}>
    <button type="button" style={styles.faqQuestion} onClick={onClick} aria-expanded={isOpen}>
      <span style={styles.faqQuestionText}>{question}</span>
      <span style={styles.faqIcon}>{isOpen ? '−' : '+'}</span>
    </button>
    {isOpen && <div style={styles.faqAnswer}>{answer}</div>}
  </div>
);

const WhyUsCard = ({ icon, title, description }) => (
  <div className="t360-surface-card" style={styles.whyUsCard}>
    <div style={styles.iconPill}>{icon}</div>
    <h3 style={styles.whyUsTitle}>{title}</h3>
    <p style={styles.whyUsDesc}>{description}</p>
  </div>
);

const ClientLogo = ({ name, icon }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="t360-surface-card" style={styles.clientTile}>
      <div style={styles.clientLogoBox}>
        {imgError ? (
          <div style={styles.clientFallback}>{name.charAt(0)}</div>
        ) : (
          <img
            src={icon}
            alt={name}
            style={styles.clientLogoImg}
            onError={() => setImgError(true)}
          />
        )}
      </div>
      <div style={styles.clientName}>{name}</div>
    </div>
  );
};

export default function Home() {
  const [mapUrl, setMapUrl] = useState(
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.825206771124!2d77.45208197505197!3d11.4474958931111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba93d0024c1379d%3A0xa2fdf9df2e3aa229!2sTHIRAN360AI!5e0!3m2!1sen!2sin!4v1715678901234!5m2!1sen!2sin'
  );

  const branches = [
    {
      name: 'Gobichettipalayam',
      url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.825206771124!2d77.45208197505197!3d11.4474958931111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba93d0024c1379d%3A0xa2fdf9df2e3aa229!2sTHIRAN360AI!5e0!3m2!1sen!2sin!4v1715678901234!5m2!1sen!2sin'
    },
    {
      name: 'Gobi Arts & Science',
      url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.8407482394745!2d77.40129207505197!3d11.449380693109311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba93d698888c345%3A0xe08dd16d1dcc4ba2!2sGobi%20Arts%20%26%20Science%20College%2C%20Gobi!5e0!3m2!1sen!2sin!4v1715678905678!5m2!1sen!2sin'
    },
    {
      name: 'Chennai',
      url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.974415516999!2d80.23608797507641!3d13.030720893115456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267aca5c479bf%3A0x80438f7a91125c80!2sThiran%20Technologies%20Private%20Limited!5e0!3m2!1sen!2sin!4v1715678910111!5m2!1sen!2sin'
    },
    {
      name: 'Bengaluru',
      url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.384666571434!2d77.62865417507498!3d12.916045793105747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae149214dcc221%3A0xbc38b6634d3a25b7!2sReckonsys%20Tech%20Labs%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1715678915555!5m2!1sen!2sin'
    }
  ];

  const [page, setPage] = useState('home');
  const [activeSection, setActiveSection] = useState('home');
  const [openFAQ, setOpenFAQ] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [status, setStatus] = useState({
    show: false,
    type: '',
    message: ''
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const contactRef = useRef(null);
  const clientsRef = useRef(null);
  const testimonialsRef = useRef(null);
  const whyUsRef = useRef(null);
  const faqRef = useRef(null);
  const statsRef = useRef(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPhone = (phone) => /^[0-9]{10,15}$/.test(phone);

  const autoHideStatus = () => {
    setTimeout(() => {
      setStatus({ show: false, type: '', message: '' });
    }, 4000);
  };

  const showSuccess = (msg) => {
    setStatus({ show: true, type: 'success', message: msg });
    autoHideStatus();
  };

  const showError = (msg) => {
    setStatus({ show: true, type: 'error', message: msg });
    autoHideStatus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, phone, message } = formData;

    if (!name || name.trim().length < 2) {
      return showError('Please enter a valid name.');
    }

    if (!email || !isValidEmail(email)) {
      return showError('Please enter a valid email address.');
    }

    if (!phone || !isValidPhone(phone)) {
      return showError('Please enter a valid phone number.');
    }

    if (!message || message.trim().length < 5) {
      return showError('Message must be at least 5 characters.');
    }

    const payload = { name, email, phone, message };

    try {
      setIsSubmitting(true);

      const scriptURL =
        'https://script.google.com/macros/s/AKfycbzj2pBC13CeVCR4yXL-uCqYJ0fIK2j_88YYtGuwkir4ySdYfXuVricMhq2iTeEGMvwY/exec';

      await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify(payload)
      });

      showSuccess('Thank you! Your message has been sent successfully.');

      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (error) {
      showError('Something went wrong. Please try again.');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const sections = [
      { id: 'home', ref: homeRef },
      { id: 'about', ref: aboutRef },
      { id: 'services', ref: servicesRef },
      { id: 'clients', ref: clientsRef },
      { id: 'contact', ref: contactRef },
      { id: 'whyus', ref: whyUsRef },
      { id: 'faq', ref: faqRef },
      { id: 'testimonials', ref: testimonialsRef }
    ].filter((section) => section.ref.current);

    const options = {
      threshold: 0.3,
      rootMargin: '-20% 0px -20% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && page === 'home') {
          setActiveSection(entry.target.id || 'home');
        }
      });
    }, options);

    sections.forEach((section) => {
      observer.observe(section.ref.current);
    });

    return () => {
      sections.forEach((section) => {
        if (section.ref.current) {
          observer.unobserve(section.ref.current);
        }
      });
    };
  }, [page]);

  useEffect(() => {
    if (page === 'products') {
      setActiveSection('products');
    } else if (page === 'home') {
      setActiveSection('home');
    }
  }, [page]);

  const scrollToSection = (section) => {
    const refs = {
      home: homeRef,
      about: aboutRef,
      services: servicesRef,
      contact: contactRef,
      clients: clientsRef,
      testimonials: testimonialsRef,
      whyus: whyUsRef,
      faq: faqRef,
      stats: statsRef
    };

    if (refs[section]?.current) {
      refs[section].current.scrollIntoView({ behavior: 'smooth' });
      if (page === 'home') {
        setActiveSection(section);
      }
    }
  };

  const faqs = [
    {
      question: 'What services does Thiran360AI offer?',
      answer:
        'We offer comprehensive technology solutions including web development, mobile app development, IoT solutions, backend & DevOps services, and digital marketing strategies.'
    },
    {
      question: 'How long does a typical project take?',
      answer:
        'Project timelines vary based on complexity. A basic website takes 4-6 weeks, while complex enterprise solutions can take 3-6 months. We provide detailed timelines during consultation.'
    },
    {
      question: 'Do you provide post-launch support?',
      answer:
        'Yes, we offer comprehensive post-launch support including maintenance, updates, bug fixes, and performance optimization with various support packages.'
    },
    {
      question: 'What technologies do you specialize in?',
      answer:
        'We specialize in modern technologies including React, Next.js, Node.js, Flutter, React Native, AWS, Azure, Docker, Kubernetes, and various AI/ML frameworks.'
    },
    {
      question: 'How do you ensure project quality?',
      answer:
        'We follow agile methodologies, conduct regular code reviews, implement comprehensive testing strategies, and maintain transparent communication throughout the project lifecycle.'
    }
  ];

  const whyUsPoints = [
    {
      icon: '🚀',
      title: 'Innovation First',
      description:
        'We stay ahead of technology trends, implementing cutting-edge solutions that give your business a competitive edge.'
    },
    {
      icon: '🎯',
      title: 'Client-Centric Approach',
      description:
        'Your success is our priority. We work closely with you to understand your goals and deliver solutions that exceed expectations.'
    },
    {
      icon: '⚡',
      title: 'Rapid Execution',
      description:
        'With streamlined processes and experienced teams, we deliver high-quality solutions faster without compromising on quality.'
    },
    {
      icon: '🛡️',
      title: 'Quality Assurance',
      description:
        'Rigorous testing and quality control measures ensure robust, secure, and scalable solutions that stand the test of time.'
    }
  ];

  const partnersList = [
    {
      company: 'AWS Partner',
      level: 'Advanced Partner',
      type: 'svg',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '56px', height: '56px', color: '#0284c7' }}>
          <path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335c-.072.048-.144.072-.208.072-.08 0-.16-.04-.239-.112-.112-.12-.207-.248-.279-.384-.072-.135-.144-.287-.224-.463-.56.657-1.263.984-2.103.984-.6 0-1.079-.168-1.431-.512-.353-.344-.528-.8-.528-1.375 0-.608.216-1.104.656-1.483.44-.38 1.023-.567 1.759-.567.24 0 .488.016.752.056.263.04.536.088.823.152v-.504c0-.52-.112-.888-.328-1.096-.223-.208-.6-.312-1.135-.312-.24 0-.487.032-.744.08-.255.048-.504.112-.752.192-.112.048-.192.08-.24.096-.047.016-.08.024-.104.024-.088 0-.136-.064-.136-.192v-.304c0-.096.016-.176.056-.224.04-.048.112-.096.216-.136.24-.12.527-.224.872-.303.344-.08.712-.12 1.104-.12.84 0 1.455.192 1.863.568.4.376.608.952.608 1.727v2.279zm-2.895 1.087c.24 0 .48-.04.735-.127.256-.088.48-.24.672-.432.12-.12.207-.256.256-.416.048-.16.08-.352.08-.568v-.271c-.216-.04-.44-.072-.672-.096-.231-.023-.448-.04-.656-.04-.464 0-.807.088-1.031.272-.223.184-.336.448-.336.808 0 .336.08.584.256.752.168.16.432.24.776.24.008-.008.016-.008.016-.008zm5.44.783c-.112 0-.192-.016-.247-.056-.056-.04-.104-.12-.136-.224l-1.519-4.983c-.032-.112-.048-.184-.048-.24 0-.096.048-.152.144-.152h.591c.12 0 .2.016.247.056.056.04.096.12.128.224l1.087 4.279 1.015-4.279c.024-.112.064-.184.12-.224.056-.04.136-.056.255-.056h.48c.12 0 .2.016.256.056.056.04.104.12.12.224l1.023 4.335 1.119-4.335c.032-.112.08-.184.128-.224.056-.04.136-.056.247-.056h.56c.096 0 .152.048.152.152 0 .032-.008.072-.016.12-.008.04-.024.104-.048.168l-1.559 4.983c-.032.112-.08.184-.136.224-.056.04-.136.056-.247.056h-.512c-.12 0-.2-.016-.256-.056-.056-.04-.104-.12-.12-.224l-1.007-4.199-1.007 4.199c-.024.112-.064.184-.12.224-.056.04-.136.056-.256.056h-.511zm8.159.215c-.328 0-.656-.04-.975-.112-.32-.08-.56-.16-.712-.256-.096-.056-.16-.12-.184-.176-.024-.056-.04-.12-.04-.176v-.312c0-.128.048-.192.136-.192.04 0 .08.008.12.024.04.016.104.04.168.072.231.104.48.184.744.24.264.056.52.08.783.08.44 0 .78-.08 1.023-.232.247-.152.368-.368.368-.656 0-.192-.064-.352-.184-.48-.12-.128-.336-.248-.64-.36l-.919-.28c-.464-.144-.808-.36-1.023-.656-.215-.288-.328-.608-.328-.968 0-.28.064-.528.184-.752.12-.224.28-.416.496-.576.215-.16.464-.28.752-.368.287-.088.6-.128.927-.128.128 0 .264.008.392.024.136.016.256.04.376.064.112.024.216.056.312.088.096.032.168.064.216.096.08.048.136.096.168.152.032.056.048.128.048.208v.296c0 .128-.048.192-.136.192-.056 0-.152-.024-.272-.08-.416-.176-.88-.264-1.391-.264-.4 0-.712.064-.927.2-.216.136-.328.336-.328.616 0 .192.072.352.208.488.136.136.376.264.712.384l.903.28c.456.144.792.352 1.007.624.215.272.32.584.32.936 0 .288-.064.544-.184.776-.12.232-.288.432-.512.6-.224.168-.496.296-.808.384-.344.08-.696.12-1.063.12z" />
          <path d="M19.379 16.584c-3.352 2.472-8.215 3.784-12.399 3.784-5.871 0-11.159-2.168-15.159-5.776-.32-.288-.032-.68.352-.456 4.383 2.552 9.815 4.088 15.415 4.088 3.784 0 7.943-.784 11.767-2.408.576-.248 1.055.376.528.768z" />
          <path d="M20.835 14.904c-.432-.552-2.855-.264-3.943-.136-.328.04-.384-.248-.088-.456 1.919-1.352 5.079-.96 5.447-.504.368.456-.096 3.64-1.911 5.159-.28.232-.544.112-.416-.192.4-1.016 1.311-3.319.88-3.871z" />
        </svg>
      )
    },
    { company: 'Microsoft Azure', level: 'Cloud Provider', type: 'img', icon: '/microsoft.jpg' },
    { company: 'Oracle', level: 'Gold Level Partner', type: 'img', icon: '/oracle.jpg' },
    { company: 'CodingBoss', level: 'Tech Partner', type: 'img', icon: '/codingboss.png' }
  ];

  const servicesList = [
    {
      title: 'Web Development',
      desc: 'Responsive and scalable web applications built using React, Next.js, and Tailwind CSS.',
      icon: '/internet.png',
      stack: ['React', 'Next.js', 'Tailwind CSS']
    },
    {
      title: 'Mobile Apps',
      desc: 'Cross-platform apps built with Flutter and React Native for seamless mobile experiences.',
      icon: '/smartphone.png',
      stack: ['Flutter', 'React Native', 'iOS & Android']
    },
    {
      title: 'IoT Solutions',
      desc: 'Smart systems including GPS tracking, home automation, and industrial control.',
      icon: '/iot.png',
      stack: ['GPS Tracking', 'Automation', 'Industrial IoT']
    },
    {
      title: 'Backend & DevOps',
      desc: 'RESTful APIs, database integration, Docker, Kubernetes, and CI/CD pipelines.',
      icon: '/server.png',
      stack: ['Docker', 'Kubernetes', 'CI/CD']
    },
    {
      title: 'Digital Marketing',
      desc: 'Data-driven strategies including SEO, SEM, and social media campaigns.',
      icon: '/trend.png',
      stack: ['SEO', 'SEM', 'Social Media']
    }
  ];

  const clientsList = [
    { name: 'MSR', icon: '/msr.png' },
    { name: 'Kovais Beauty', icon: '/kovais.png' },
    { name: 'Shine', icon: '/shine.png' },
    { name: 'Kaykar', icon: '/kaykar.jpg' },
    { name: 'Spoken Hindi Academy', icon: '/hindi.jpeg' },
    { name: 'Coding Boss', icon: '/codingboss.png' },
    { name: 'Ruby Wellness', icon: '/ruby.jpeg' }
  ];

  const testimonialsRow1 = [
    { name: 'R. Mahesh', role: 'Operations Manager, MSR', text: 'The team demonstrated a strong understanding of our requirements and delivered with precision and professionalism.' },
    { name: 'K. Anitha', role: 'Product Lead, Kovais', text: 'Clear communication, structured execution, and excellent technical expertise throughout the project.' },
    { name: 'S. Prakash', role: 'CTO, Shine', text: 'Their approach was practical and business-focused, helping us achieve measurable results.' },
    { name: 'A. Nandhini', role: 'Founder, Texi', text: 'A reliable partner who delivered high-quality work while respecting timelines.' }
  ];

  const testimonialsRow2 = [
    { name: 'V. Suresh', role: 'Project Manager', text: 'Consistent delivery and excellent coordination made the collaboration smooth and effective.' },
    { name: 'P. Kavitha', role: 'Business Head', text: 'Their post-delivery support and attention to detail were highly appreciated.' },
    { name: 'M. Arjun', role: 'Technology Consultant', text: 'Strong technical foundation combined with a professional mindset.' },
    { name: 'L. Priya', role: 'Startup Founder', text: 'High-quality execution with transparency and clear communication throughout.' }
  ];

  return (
    <div style={styles.pageContainer}>
      {isSubmitting && (
        <div className="screen-loader">
          <div className="loader-card">
            <span className="screen-spinner" />
            <p>Sending your message...</p>
          </div>
        </div>
      )}

      {status.show && (
        <div className={`status-card ${status.type}`}>
          <span>{status.type === 'success' ? '✅' : '❌'}</span>
          <p>{status.message}</p>
        </div>
      )}

      <Navbar
        setPage={setPage}
        scrollToSection={scrollToSection}
        activeSection={activeSection}
        page={page}
      />

      <div ref={homeRef} id="home" style={styles.mainOffset}>
        {page === 'home' ? (
          <>
            {/* HERO & METRICS STRIP */}
            <section style={styles.heroBand}>
              <div className="t360-container">
                <div className="t360-hero-grid" style={styles.heroGrid}>
                  <div style={styles.heroCopyCol}>
                    <span className="t360-eyebrow">360° AI &amp; Digital Engineering</span>
                    <h1 style={styles.mainTitle}>
                      Transform Ideas Into{' '}
                      <span style={styles.accentText}>Digital Reality</span>
                    </h1>
                    <p style={styles.heroSub}>
                      Innovative technology solutions built for the next generation
                    </p>
                    <div style={styles.heroBtnRow}>
                      <button
                        type="button"
                        className="t360-btn-primary"
                        onClick={() => {
                          setPage('products');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        Explore Products →
                      </button>
                      <button
                        type="button"
                        className="t360-btn-secondary"
                        onClick={() => scrollToSection('contact')}
                      >
                        Contact Team
                      </button>
                    </div>
                  </div>

                  <div style={styles.heroMediaCol}>
                    <div style={styles.heroMediaFrame}>
                      <video autoPlay muted loop playsInline style={styles.heroVideo}>
                        <source src="/bg2.mp4" type="video/mp4" />
                      </video>
                      <div style={styles.heroMediaBar}>
                        <span style={styles.statusDot} />
                        <span>Intelligent Software • Web, Mobile, IoT &amp; Cloud</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ===== REDESIGNED STATS CARD (scoped: t360-statsv2-*) ===== */}
                <div ref={statsRef} id="stats" className="t360-statsv2">
                  <style>{`
                    .t360-statsv2 {
                      margin-top: 48px;
                      display: grid;
                      grid-template-columns: repeat(4, 1fr);
                      gap: 16px;
                      padding: 16px;
                      border-radius: 24px;
                      background: linear-gradient(135deg, #0f172a 0%, #0c4a6e 100%);
                      border: 1px solid rgba(125, 211, 252, 0.25);
                      box-shadow: 0 24px 48px -16px rgba(12, 74, 110, 0.45);
                    }
                    .t360-statsv2-cell {
                      position: relative;
                      display: flex;
                      flex-direction: column;
                      gap: 6px;
                      padding: 22px 22px 20px;
                      border-radius: 16px;
                      background: rgba(255, 255, 255, 0.06);
                      border: 1px solid rgba(186, 230, 253, 0.14);
                      overflow: hidden;
                      transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease;
                    }
                    .t360-statsv2-cell::before {
                      content: '';
                      position: absolute;
                      top: 0;
                      left: 22px;
                      width: 36px;
                      height: 3px;
                      border-radius: 0 0 4px 4px;
                      background: #38bdf8;
                    }
                    .t360-statsv2-cell:hover {
                      transform: translateY(-4px);
                      background: rgba(255, 255, 255, 0.1);
                      border-color: rgba(125, 211, 252, 0.4);
                    }
                    .t360-statsv2-icon {
                      width: 46px;
                      height: 46px;
                      border-radius: 14px;
                      display: inline-flex;
                      align-items: center;
                      justify-content: center;
                      font-size: 1.35rem;
                      background: rgba(56, 189, 248, 0.16);
                      border: 1px solid rgba(125, 211, 252, 0.3);
                      margin-bottom: 10px;
                    }
                    .t360-statsv2-number {
                      font-family: 'Plus Jakarta Sans', sans-serif;
                      font-size: 2.6rem;
                      font-weight: 800;
                      line-height: 1;
                      color: #ffffff;
                      font-variant-numeric: tabular-nums;
                    }
                    .t360-statsv2-suffix {
                      color: #38bdf8;
                    }
                    .t360-statsv2-label {
                      margin: 0;
                      font-size: 0.9rem;
                      font-weight: 600;
                      color: #bae6fd;
                      letter-spacing: 0.01em;
                    }
                    @media (max-width: 900px) {
                      .t360-statsv2 { grid-template-columns: repeat(2, 1fr); }
                    }
                    @media (max-width: 420px) {
                      .t360-statsv2 { gap: 12px; padding: 12px; }
                      .t360-statsv2-cell { padding: 18px 16px 16px; }
                      .t360-statsv2-number { font-size: 2.1rem; }
                    }
                  `}</style>

                  {[
                    { number: '60+', label: 'Projects Completed', icon: '🎯', suffix: '' },
                    { number: '40+', label: 'Global Partnerships', icon: '🤝', suffix: '' },
                    { number: '48+', label: 'Expert Team Members', icon: '👥', suffix: '' },
                    { number: '5', label: 'Years of Excellence', icon: '⭐', suffix: '+' }
                  ].map((stat, i) => (
                    <div key={i} className="t360-statsv2-cell">
                      <div className="t360-statsv2-icon">{stat.icon}</div>
                      <div className="t360-statsv2-number">
                        <Counter end={parseInt(stat.number, 10)} />
                        <span className="t360-statsv2-suffix">{stat.suffix}</span>
                      </div>
                      <p className="t360-statsv2-label">{stat.label}</p>
                    </div>
                  ))}
                </div>
                {/* ===== END REDESIGNED STATS CARD ===== */}
              </div>
            </section>

            {/* ABOUT: STORY & VALUES */}
            <section id="about" ref={aboutRef} style={styles.lightSection}>
              <div className="t360-container">
                <div style={styles.sectionHeader}>
                  <span className="t360-eyebrow">About Us</span>
                  <h2 style={styles.sectionTitle}>
                    A Global Software Powerhouse Where{' '}
                    <span style={styles.accentText}>Innovation Meets Excellence</span>
                  </h2>
                  <p style={styles.sectionSubtitle}>
                    Empowering businesses with cutting-edge technology solutions
                  </p>
                </div>

                <div className="t360-two-col" style={styles.aboutGrid}>
                  <div className="t360-surface-card" style={styles.editorialCard}>
                    <div style={styles.iconPill}>🎯</div>
                    <h3 style={styles.cardTitle}>Our Story</h3>
                    <p style={styles.cardText}>
                      <strong>About Thiran:</strong> The name &apos;Thiran&apos; symbolizes talent and ability—qualities that define our team.
                    </p>
                    <p style={styles.cardText}>
                      <strong>360 Approach:</strong> Represents our all-encompassing approach to development—considering every angle.
                    </p>
                    <p style={styles.cardText}>
                      <strong>Artificial Intelligence:</strong> Reflects our commitment to creating forward-thinking, transformative experiences.
                    </p>
                  </div>

                  <div className="t360-surface-card" style={styles.editorialCard}>
                    <div style={styles.iconPill}>💎</div>
                    <h3 style={styles.cardTitle}>Our Values</h3>
                    <p style={styles.cardText}>
                      <strong>Our Vision:</strong> To become a global leader in intelligent digital transformation.
                    </p>
                    <p style={styles.cardText}>
                      <strong>Our Mission:</strong> To craft future-ready experiences by blending creativity, technology, and strategy.
                    </p>
                    <p style={styles.cardText}>
                      <strong>Innovation:</strong> We constantly push boundaries, harnessing emerging technologies.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* WHY CHOOSE US */}
            <section id="whyus" ref={whyUsRef} style={styles.altSection}>
              <div className="t360-container">
                <div style={styles.sectionHeader}>
                  <span className="t360-eyebrow">Why Choose Us</span>
                  <h2 style={styles.sectionTitle}>
                    The <span style={styles.accentText}>Thiran360AI Advantage</span>
                  </h2>
                  <p style={styles.sectionSubtitle}>
                    Discover what sets us apart in the world of technology solutions
                  </p>
                </div>

                <div className="t360-four-col" style={styles.whyUsGrid}>
                  {whyUsPoints.map((point, index) => (
                    <WhyUsCard
                      key={index}
                      icon={point.icon}
                      title={point.title}
                      description={point.description}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* PARTNERSHIPS */}
            <section style={styles.lightSection}>
              <div className="t360-container">
                <div style={styles.sectionHeader}>
                  <span className="t360-eyebrow">Partnerships</span>
                  <h2 style={styles.sectionTitle}>
                    Trusted <span style={styles.accentText}>Global Technology Partners</span>
                  </h2>
                  <p style={styles.sectionSubtitle}>
                    Collaborating with industry leaders to deliver excellence
                  </p>
                </div>
              </div>

              <div className="t360-marquee-viewport">
                <div className="t360-marquee-track">
                  {[0, 1].map((loopIndex) =>
                    partnersList.map((partner, i) => (
                      <div key={`${loopIndex}-${i}`} className="t360-surface-card" style={styles.partnershipCard}>
                        <div style={styles.partnerMedia}>
                          {partner.type === 'svg' ? (
                            partner.svg
                          ) : (
                            <img
                              src={partner.icon}
                              alt={partner.company}
                              style={styles.partnerImg}
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          )}
                        </div>
                        <h4 style={styles.partnerName}>{partner.company}</h4>
                        <p style={styles.partnerLevel}>{partner.level}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </section>

            {/* SERVICES */}
            <section id="services" ref={servicesRef} style={styles.altSection}>
              <div className="t360-container">
                <div style={styles.sectionHeader}>
                  <span className="t360-eyebrow">Our Services</span>
                  <h2 style={styles.sectionTitle}>
                    Comprehensive <span style={styles.accentText}>Technology Solutions</span>
                  </h2>
                  <p style={styles.sectionSubtitle}>
                    End-to-end services tailored to your business needs
                  </p>
                </div>

                <div style={styles.servicesGrid}>
                  {servicesList.map((service, i) => (
                    <div key={i} className="t360-surface-card" style={styles.serviceCard}>
                      <div style={styles.serviceTopBar} />
                      <div style={styles.serviceIconWrap}>
                        <img
                          src={service.icon}
                          alt={service.title}
                          style={styles.serviceIconImg}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                      <h3 style={styles.serviceTitle}>{service.title}</h3>
                      <p style={styles.serviceDesc}>{service.desc}</p>
                      <div style={styles.stackRow}>
                        {service.stack.map((s, sIdx) => (
                          <span key={sIdx} style={styles.stackTag}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CLIENTS */}
            <section id="clients" ref={clientsRef} style={styles.lightSection}>
              <div className="t360-container">
                <div style={styles.sectionHeader}>
                  <span className="t360-eyebrow">Our Clients</span>
                  <h2 style={styles.sectionTitle}>
                    Trusted By <span style={styles.accentText}>Industry Leaders</span>
                  </h2>
                  <p style={styles.sectionSubtitle}>
                    Building lasting partnerships with forward-thinking companies
                  </p>
                </div>

                <div style={styles.clientsGrid}>
                  {clientsList.map((client, i) => (
                    <ClientLogo key={i} name={client.name} icon={client.icon} />
                  ))}
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq" ref={faqRef} style={styles.altSection}>
              <div className="t360-container">
                <div style={styles.sectionHeader}>
                  <span className="t360-eyebrow">FAQ</span>
                  <h2 style={styles.sectionTitle}>
                    Frequently Asked <span style={styles.accentText}>Questions</span>
                  </h2>
                  <p style={styles.sectionSubtitle}>
                    Find answers to common questions about our services
                  </p>
                </div>

                <div style={styles.faqContainer}>
                  {faqs.map((faq, index) => (
                    <FAQItem
                      key={index}
                      question={faq.question}
                      answer={faq.answer}
                      isOpen={openFAQ === index}
                      onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* TESTIMONIALS */}
            <section id="testimonials" ref={testimonialsRef} style={styles.lightSection}>
              <div className="t360-container">
                <div style={styles.sectionHeader}>
                  <span className="t360-eyebrow">Testimonials</span>
                  <h2 style={styles.sectionTitle}>
                    Trusted by <span style={styles.accentText}>Professionals</span>
                  </h2>
                  <p style={styles.sectionSubtitle}>
                    See what our clients say about working with us
                  </p>
                </div>
              </div>

              <div className="t360-marquee-viewport" style={{ marginBottom: '20px' }}>
                <div className="t360-marquee-track">
                  {[...Array(2)].flatMap(() => testimonialsRow1).map((t, i) => (
                    <div key={`r1-${i}`} className="t360-surface-card" style={styles.testimonialCard}>
                      <p style={styles.testimonialText}>&ldquo;{t.text}&rdquo;</p>
                      <div style={styles.testimonialMeta}>
                        <div style={styles.testimonialName}>{t.name}</div>
                        <div style={styles.testimonialRole}>{t.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="t360-marquee-viewport">
                <div className="t360-marquee-track-reverse">
                  {[...Array(2)].flatMap(() => testimonialsRow2).map((t, i) => (
                    <div key={`r2-${i}`} className="t360-surface-card" style={styles.testimonialCard}>
                      <p style={styles.testimonialText}>&ldquo;{t.text}&rdquo;</p>
                      <div style={styles.testimonialMeta}>
                        <div style={styles.testimonialName}>{t.name}</div>
                        <div style={styles.testimonialRole}>{t.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CONTACT SECTION */}
            <section id="contact" ref={contactRef} style={styles.altSection}>
              <div className="t360-container">
                <div style={styles.sectionHeader}>
                  <span className="t360-eyebrow">Contact Us</span>
                  <h2 style={styles.sectionTitle}>
                    Let&apos;s Build Something{' '}
                    <span style={styles.accentText}>Amazing Together</span>
                  </h2>
                  <p style={styles.sectionSubtitle}>
                    Ready to transform your ideas into reality? Get in touch with our team
                  </p>
                </div>

                <div className="t360-contact-grid" style={styles.contactGrid}>
                  <div className="t360-surface-card" style={styles.formCard}>
                    <h3 style={styles.cardTitle}>Get In Touch</h3>
                    <p style={{ ...styles.cardText, marginBottom: '24px' }}>
                      Have a project in mind? Let&apos;s discuss how we can help bring your vision to life.
                    </p>
                    <input
                      name="name"
                      placeholder="Full Name"
                      style={styles.input}
                      value={formData.name}
                      onChange={handleChange}
                    />
                    <input
                      name="email"
                      placeholder="Email Address"
                      style={styles.input}
                      value={formData.email}
                      onChange={handleChange}
                    />
                    <input
                      name="phone"
                      placeholder="Phone Number"
                      style={styles.input}
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    <textarea
                      name="message"
                      placeholder="Tell us about your project"
                      style={{ ...styles.input, height: '130px', resize: 'vertical' }}
                      value={formData.message}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      className="t360-btn-primary"
                      style={{ width: '100%' }}
                      onClick={handleSubmit}
                    >
                      Send Message
                    </button>
                  </div>

                  <div className="t360-surface-card" style={styles.infoCard}>
                    <div style={styles.ceoHeader}>
                      <h4 style={styles.ceoName}>Maanickavasagar G</h4>
                      <p style={styles.ceoTitle}>Chief Executive Officer &amp; Founder</p>
                      <div style={styles.ceoQuote}>
                        &ldquo;At Thiran, our vision is to empower innovation through intelligence —
                        creating tech that doesn&apos;t just work, but inspires.&rdquo;
                      </div>
                    </div>

                    <h3 style={{ ...styles.cardTitle, marginTop: '24px', marginBottom: '12px' }}>
                      Our Branches
                    </h3>
                    <div style={styles.branchRow}>
                      {branches.map((branch, i) => {
                        const isSelected = mapUrl === branch.url;
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setMapUrl(branch.url)}
                            style={{
                              ...styles.branchBtn,
                              backgroundColor: isSelected ? '#0284c7' : '#f0f9ff',
                              color: isSelected ? '#ffffff' : '#0f172a',
                              borderColor: isSelected ? '#0284c7' : '#bae6fd'
                            }}
                          >
                            📍 {branch.name}
                          </button>
                        );
                      })}
                    </div>

                    <div style={styles.mapContainer}>
                      <iframe
                        src={mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0, display: 'block' }}
                        allowFullScreen=""
                        loading="lazy"
                        title="Thiran360AI Location"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* FOOTER */}
            <footer style={styles.footer}>
              <div className="t360-container">
                <div className="t360-footer-grid" style={styles.footerContent}>
                  <div>
                    <img
                      src="/T360 full Logo.png"
                      alt="Thiran360AI"
                      style={{ height: '76px', width: 'auto', marginBottom: '16px', display: 'block' }}
                    />
                    <p style={styles.footerLead}>
                      Crafting innovative technology solutions that transform businesses through AI and
                      modern development.
                    </p>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      {[
                        {
                          icon: '/business.png',
                          link: 'https://www.linkedin.com/company/thiran360ai/posts/?feedView=all'
                        },
                        {
                          icon: '/instagram.png',
                          link: 'https://www.instagram.com/thiran_360_ai?igsh=ODhmYzVwMzg2NGg0'
                        }
                      ].map((social, i) => (
                        <a
                          key={i}
                          href={social.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={styles.footerSocial}
                        >
                          <img
                            src={social.icon}
                            alt="social"
                            style={{ width: '18px', height: '18px', objectFit: 'contain', filter: 'invert(1)' }}
                          />
                        </a>
                      ))}
                    </div>
                  </div>

                  <div style={styles.footerColumn}>
                    <h4 style={styles.footerHeading}>Services</h4>
                    {['Web Development', 'Mobile Apps', 'IoT Solutions', 'Backend & DevOps', 'Digital Marketing'].map(
                      (item, i) => (
                        <a key={i} href="#services" style={styles.footerLink}>
                          {item}
                        </a>
                      )
                    )}
                  </div>

                  <div style={styles.footerColumn}>
                    <h4 style={styles.footerHeading}>Company</h4>
                    {[
                      { text: 'About Us', section: 'about' },
                      { text: 'Why Us', section: 'whyus' },
                      { text: 'FAQ', section: 'faq' },
                      { text: 'Contact', section: 'contact' }
                    ].map((item, i) => (
                      <a
                        key={i}
                        href={`#${item.section}`}
                        style={styles.footerLink}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(item.section);
                        }}
                      >
                        {item.text}
                      </a>
                    ))}
                  </div>

                  <div style={styles.footerColumn}>
                    <h4 style={styles.footerHeading}>Legal</h4>
                    {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item, i) => (
                      <a key={i} href="#contact" style={styles.footerLink}>
                        {item}
                      </a>
                    ))}
                  </div>
                </div>

                <div style={styles.footerBottom}>
                  <p style={{ margin: 0, color: '#94a3b8' }}>© 2026 Thiran360AI. All rights reserved.</p>
                  <div style={{ display: 'flex', gap: '24px' }}>
                    {['Privacy', 'Terms', 'Cookies'].map((item, i) => (
                      <a key={i} href="#contact" style={{ color: '#94a3b8', textDecoration: 'none' }}>
                        {item}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </footer>
          </>
        ) : (
          <ProductsPage setPage={setPage} />
        )}
      </div>

      <Chatbot />
    </div>
  );
}

const styles = {
  pageContainer: {
    fontFamily: "'Inter', sans-serif",
    color: '#0f172a',
    background: 'linear-gradient(180deg, #e0f2fe 0%, #f0f9ff 45%, #e0f2fe 100%)',
    minHeight: '100vh',
    position: 'relative'
  },
  mainOffset: {
    paddingTop: '92px'
  },
  nav: {
    position: 'fixed',
    top: '14px',
    left: 0,
    right: 0,
    margin: '0 auto',
    width: 'calc(100% - 32px)',
    maxWidth: '1200px',
    height: '64px',
    backgroundColor: 'rgba(255, 255, 255, 0.72)',
    backdropFilter: 'blur(16px) saturate(160%)',
    WebkitBackdropFilter: 'blur(16px) saturate(160%)',
    border: '1px solid rgba(186, 230, 253, 0.9)',
    borderRadius: '999px',
    zIndex: 1000,
    transition: 'box-shadow 0.3s ease'
  },
  headerInner: {
    height: '100%',
    padding: '0 10px 0 22px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px'
  },
  logo: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0
  },
  logoImg1: {
    height: '38px',
    width: 'auto',
    objectFit: 'contain'
  },
  logoImgWhite: {
    height: '24px',
    width: 'auto',
    objectFit: 'contain'
  },
  navLinks: {
    display: 'flex',
    gap: '4px',
    alignItems: 'center'
  },
  navLinkBtn: {
    background: 'none',
    border: 'none',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.92rem',
    fontWeight: 600,
    padding: '8px 16px',
    borderRadius: '999px',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    transition: 'background-color 0.2s ease, color 0.2s ease'
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  headerCta: {
    padding: '10px 20px',
    fontSize: '0.88rem',
    borderRadius: '999px'
  },
  mobileMenuButton: {
    display: 'none',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    border: '1px solid #bae6fd',
    backgroundColor: '#ffffff',
    cursor: 'pointer'
  },
  sideNavOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15, 23, 42, 0.45)',
    zIndex: 2000
  },
  sideNav: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '300px',
    maxWidth: '85vw',
    height: '100vh',
    backgroundColor: '#ffffff',
    borderRight: '1px solid #bae6fd',
    zIndex: 2001,
    transition: 'transform 0.3s ease',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column'
  },
  sideNavHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '18px 20px',
    borderBottom: '1px solid #bae6fd'
  },
  brandLockup: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px'
  },
  sideNavBrandText: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontWeight: 800,
    fontSize: '1rem',
    color: '#0f172a'
  },
  sideNavClose: {
    width: '34px',
    height: '34px',
    borderRadius: '8px',
    border: '1px solid #bae6fd',
    backgroundColor: '#f0f9ff',
    color: '#0f172a',
    cursor: 'pointer'
  },
  sideNavContent: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  sideNavItem: {
    width: '100%',
    textAlign: 'left',
    padding: '11px 12px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: 'transparent',
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#0f172a',
    cursor: 'pointer'
  },
  sideNavDropdown: {
    margin: '4px 0',
    padding: '8px',
    borderRadius: '10px',
    backgroundColor: '#f0f9ff',
    border: '1px solid #bae6fd'
  },
  sideNavDropdownTitle: {
    fontSize: '0.75rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    color: '#0284c7',
    padding: '4px 8px 6px'
  },
  sideNavDropdownItem: {
    width: '100%',
    textAlign: 'left',
    padding: '8px 10px',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: 'transparent',
    fontSize: '0.88rem',
    color: '#334155',
    cursor: 'pointer'
  },
  dropdownContainer: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center'
  },
  dropdownMenu: {
    position: 'absolute',
    top: 'calc(100% + 14px)',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#ffffff',
    border: '1px solid #bae6fd',
    borderRadius: '18px',
    padding: '8px',
    width: '250px',
    boxShadow: '0 16px 32px rgba(2, 132, 199, 0.18)',
    zIndex: 1100
  },
  dropdownItem: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 12px',
    borderRadius: '12px',
    border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer'
  },
  dropdownIcon: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    backgroundColor: '#e0f2fe',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1rem',
    flexShrink: 0
  },
  dropdownItemTitle: {
    display: 'block',
    fontWeight: 600,
    color: '#0f172a',
    fontSize: '0.88rem'
  },
  dropdownItemDesc: {
    display: 'block',
    fontSize: '0.76rem',
    color: '#64748b'
  },
  heroBand: {
    padding: '64px 0 72px',
    background: 'linear-gradient(180deg, #bae6fd 0%, #e0f2fe 55%, #f0f9ff 100%)',
    borderBottom: '1px solid #bae6fd'
  },
  heroGrid: {
    display: 'grid',
    gridTemplateColumns: '1.15fr 0.85fr',
    gap: '48px',
    alignItems: 'center'
  },
  heroCopyCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start'
  },
  mainTitle: {
    marginTop: '18px',
    fontSize: 'clamp(2.25rem, 4.5vw, 3.6rem)',
    fontWeight: 800,
    lineHeight: 1.12,
    letterSpacing: '-0.025em',
    color: '#0f172a'
  },
  accentText: {
    color: '#0284c7'
  },
  heroSub: {
    marginTop: '16px',
    fontSize: '1.08rem',
    color: '#475569',
    maxWidth: '540px',
    lineHeight: 1.65
  },
  heroBtnRow: {
    marginTop: '28px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '14px'
  },
  heroMediaCol: {
    width: '100%'
  },
  heroMediaFrame: {
    borderRadius: '20px',
    overflow: 'hidden',
    border: '1px solid #bae6fd',
    backgroundColor: '#0f172a',
    boxShadow: '0 20px 40px -15px rgba(2, 132, 199, 0.3)'
  },
  heroVideo: {
    width: '100%',
    height: '330px',
    objectFit: 'cover',
    display: 'block'
  },
  heroMediaBar: {
    padding: '12px 16px',
    backgroundColor: '#0f172a',
    color: '#e2e8f0',
    fontSize: '0.82rem',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#38bdf8',
    display: 'inline-block'
  },
  statsSection: {
    marginTop: '48px',
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    backgroundColor: '#bae6fd',
    border: '1px solid #7dd3fc',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 16px rgba(2, 132, 199, 0.08)'
  },
  statItem: {
    padding: '24px 28px',
    borderRight: '1px solid #e0f2fe'
  },
  statTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '6px'
  },
  statNumber: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '2rem',
    fontWeight: 800,
    color: '#0284c7',
    fontVariantNumeric: 'tabular-nums'
  },
  statLabel: {
    color: '#475569',
    fontWeight: 600,
    fontSize: '0.9rem'
  },
  lightSection: {
    padding: '88px 0',
    backgroundColor: '#f0f9ff'
  },
  altSection: {
    padding: '88px 0',
    backgroundColor: '#e0f2fe',
    borderTop: '1px solid #bae6fd',
    borderBottom: '1px solid #bae6fd'
  },
  sectionHeader: {
    textAlign: 'center',
    maxWidth: '680px',
    margin: '0 auto 52px'
  },
  sectionTitle: {
    marginTop: '14px',
    fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
    fontWeight: 800,
    lineHeight: 1.2,
    letterSpacing: '-0.02em',
    color: '#0f172a'
  },
  sectionSubtitle: {
    fontSize: '1.04rem',
    color: '#475569',
    marginTop: '12px',
    lineHeight: 1.65
  },
  aboutGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '28px'
  },
  editorialCard: {
    backgroundColor: '#bae6fd',
    border: '1px solid #7dd3fc',
    padding: '32px'
  },
  iconPill: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    backgroundColor: '#e0f2fe',
    border: '1px solid #bae6fd',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.4rem',
    marginBottom: '18px'
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: 700,
    marginBottom: '12px',
    color: '#0f172a'
  },
  cardText: {
    color: '#475569',
    lineHeight: 1.7,
    marginBottom: '10px',
    fontSize: '0.96rem'
  },
  whyUsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '24px'
  },
  whyUsCard: {
    backgroundColor: '#bae6fd',
    border: '1px solid #7dd3fc',
    padding: '28px 24px'
  },
  whyUsTitle: {
    fontSize: '1.15rem',
    fontWeight: 700,
    marginBottom: '10px',
    color: '#0f172a'
  },
  whyUsDesc: {
    color: '#475569',
    lineHeight: 1.7,
    fontSize: '0.94rem'
  },
  partnershipCard: {
    backgroundColor: '#bae6fd',
    border: '1px solid #7dd3fc',
    width: '250px',
    flexShrink: 0,
    padding: '24px',
    textAlign: 'center'
  },
  partnerMedia: {
    height: '68px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '14px'
  },
  partnerImg: {
    maxHeight: '56px',
    maxWidth: '120px',
    objectFit: 'contain'
  },
  partnerName: {
    margin: '0 0 4px 0',
    color: '#0f172a',
    fontSize: '1.05rem',
    fontWeight: 700
  },
  partnerLevel: {
    margin: 0,
    fontSize: '0.86rem',
    color: '#0284c7',
    fontWeight: 600
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px'
  },
  serviceCard: {
    backgroundColor: '#bae6fd',
    border: '1px solid #7dd3fc',
    padding: '28px',
    position: 'relative',
    overflow: 'hidden'
  },
  serviceTopBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    backgroundColor: '#0284c7'
  },
  serviceIconWrap: {
    width: '52px',
    height: '52px',
    borderRadius: '12px',
    backgroundColor: '#f0f9ff',
    border: '1px solid #bae6fd',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '18px'
  },
  serviceIconImg: {
    width: '30px',
    height: '30px',
    objectFit: 'contain'
  },
  serviceTitle: {
    fontSize: '1.2rem',
    fontWeight: 700,
    marginBottom: '10px',
    color: '#0f172a'
  },
  serviceDesc: {
    color: '#475569',
    lineHeight: 1.7,
    fontSize: '0.95rem'
  },
  stackRow: {
    marginTop: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  stackTag: {
    fontSize: '0.78rem',
    fontWeight: 600,
    color: '#0369a1',
    backgroundColor: '#e0f2fe',
    border: '1px solid #bae6fd',
    padding: '4px 10px',
    borderRadius: '999px'
  },
  clientsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
    gap: '20px'
  },
  clientTile: {
    backgroundColor: '#bae6fd',
    border: '1px solid #7dd3fc',
    padding: '22px 16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '12px'
  },
  clientLogoBox: {
    width: '76px',
    height: '76px',
    borderRadius: '14px',
    backgroundColor: '#f0f9ff',
    border: '1px solid #bae6fd',
    padding: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  clientLogoImg: {
    width: '100%',
    height: '100%',
    objectFit: 'contain'
  },
  clientFallback: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1.5rem',
    fontWeight: 800,
    color: '#0284c7'
  },
  clientName: {
    fontSize: '0.92rem',
    fontWeight: 700,
    color: '#0f172a'
  },
  faqContainer: {
    maxWidth: '820px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  faqItem: {
    borderRadius: '14px',
    overflow: 'hidden',
    border: '1px solid #7dd3fc',
    backgroundColor: '#bae6fd'
  },
  faqQuestion: {
    width: '100%',
    padding: '18px 22px',
    border: 'none',
    backgroundColor: '#bae6fd',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    textAlign: 'left'
  },
  faqQuestionText: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1.02rem',
    fontWeight: 700,
    color: '#0f172a'
  },
  faqIcon: {
    width: '28px',
    height: '28px',
    borderRadius: '8px',
    backgroundColor: '#e0f2fe',
    color: '#0284c7',
    fontWeight: 700,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  faqAnswer: {
    padding: '14px 22px 18px',
    color: '#475569',
    lineHeight: 1.7,
    fontSize: '0.95rem',
    borderTop: '1px solid #e0f2fe'
  },
  testimonialCard: {
    backgroundColor: '#bae6fd',
    border: '1px solid #7dd3fc',
    width: '360px',
    flexShrink: 0,
    padding: '26px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '18px'
  },
  testimonialText: {
    color: '#334155',
    lineHeight: 1.65,
    fontSize: '0.95rem'
  },
  testimonialMeta: {
    borderTop: '1px solid #e0f2fe',
    paddingTop: '12px'
  },
  testimonialName: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.95rem',
    fontWeight: 700,
    color: '#0f172a'
  },
  testimonialRole: {
    fontSize: '0.82rem',
    color: '#0284c7',
    fontWeight: 600
  },
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '28px',
    alignItems: 'start'
  },
  formCard: {
    backgroundColor: '#bae6fd',
    border: '1px solid #7dd3fc',
    padding: '32px'
  },
  infoCard: {
    backgroundColor: '#bae6fd',
    border: '1px solid #7dd3fc',
    padding: '32px'
  },
  input: {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '10px',
    border: '1px solid #bae6fd',
    marginBottom: '16px',
    fontSize: '0.95rem',
    outline: 'none',
    backgroundColor: '#ffffff',
    color: '#0f172a'
  },
  ceoHeader: {
    padding: '20px',
    borderRadius: '12px',
    backgroundColor: '#f0f9ff',
    border: '1px solid #bae6fd'
  },
  ceoName: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1.15rem',
    fontWeight: 800,
    color: '#0f172a',
    marginBottom: '4px'
  },
  ceoTitle: {
    fontSize: '0.86rem',
    color: '#0284c7',
    fontWeight: 600,
    marginBottom: '10px'
  },
  ceoQuote: {
    fontStyle: 'italic',
    color: '#475569',
    fontSize: '0.9rem',
    lineHeight: 1.6
  },
  branchRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    marginBottom: '18px'
  },
  branchBtn: {
    padding: '8px 14px',
    borderRadius: '999px',
    fontSize: '0.84rem',
    fontWeight: 600,
    border: '1px solid #bae6fd',
    cursor: 'pointer'
  },
  mapContainer: {
    height: '250px',
    borderRadius: '14px',
    overflow: 'hidden',
    border: '1px solid #bae6fd'
  },
  footer: {
    backgroundColor: '#0c4a6e',
    color: '#e0f2fe',
    padding: '64px 0 28px'
  },
  footerContent: {
    display: 'grid',
    gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
    gap: '36px',
    paddingBottom: '40px',
    borderBottom: '1px solid #075985'
  },
  footerLead: {
    color: '#bae6fd',
    lineHeight: 1.7,
    marginBottom: '18px',
    maxWidth: '320px',
    fontSize: '0.92rem'
  },
  footerColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  footerHeading: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.95rem',
    fontWeight: 700,
    color: '#ffffff',
    marginBottom: '4px'
  },
  footerLink: {
    color: '#bae6fd',
    textDecoration: 'none',
    fontSize: '0.88rem'
  },
  footerSocial: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '38px',
    height: '38px',
    borderRadius: '10px',
    backgroundColor: '#075985',
    textDecoration: 'none'
  },
  footerBottom: {
    paddingTop: '22px',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    fontSize: '0.85rem',
    color: '#bae6fd'
  }
};