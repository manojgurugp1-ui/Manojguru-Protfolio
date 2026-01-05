import './App.css'
import { useState, useEffect, useRef } from 'react'

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const heroImageRef = useRef(null);
  const aboutImageRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      // Update scroll progress
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progress = (scrolled / documentHeight) * 100;
      setScrollProgress(progress);

      // Determine active section
      const sections = ['home', 'about', 'resume', 'service', 'projects', 'contact'];
      let currentSection = 'home';
      
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= windowHeight / 2 && rect.bottom >= windowHeight / 2) {
            currentSection = section;
          }
        }
      });
      
      setActiveSection(currentSection);

      // Parallax effect for hero image
      if (heroImageRef.current) {
        const scrollPosition = window.scrollY;
        heroImageRef.current.style.transform = `translateY(${scrollPosition * 0.3}px)`;
      }

      // Fade in effect for about image
      if (aboutImageRef.current) {
        const rect = aboutImageRef.current.getBoundingClientRect();
        const isVisible = rect.top < windowHeight && rect.bottom > 0;
        if (isVisible) {
          const opacity = Math.min(1, (windowHeight - rect.top) / windowHeight);
          aboutImageRef.current.style.opacity = opacity;
          aboutImageRef.current.style.transform = `translateX(${(1 - opacity) * -50}px)`;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className={`portfolio ${isMobileMenuOpen ? 'has-mobile-menu' : ''}`}>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            <li className={activeSection === 'home' ? 'active' : ''}>
              <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
            </li>
            <li className={activeSection === 'about' ? 'active' : ''}>
              <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a>
            </li>
            <li className={activeSection === 'resume' ? 'active' : ''}>
              <a href="#resume" onClick={(e) => { e.preventDefault(); scrollToSection('resume'); }}>Experience</a>
            </li>
          </ul>

          <div className="nav-logo">
            <div className="logo-circle">MG</div>
            <span>Manoj</span>
          </div>

          <ul className={`nav-menu-right ${isMobileMenuOpen ? 'active' : ''}`}>
            <li className={activeSection === 'projects' ? 'active' : ''}>
              <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}>Project</a>
            </li>
            <li className={activeSection === 'service' ? 'active' : ''}>
              <a href="#service" onClick={(e) => { e.preventDefault(); scrollToSection('service'); }}>Service</a>
            </li>
            <li className={activeSection === 'contact' ? 'active' : ''}>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
            </li>
          </ul>

          {/* Mobile Menu Toggle */}
          <div 
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="section home-section">
        <div className="hero-background">
          <img src="/character-hero.png" alt="" className="hero-bg-image" 
               onError={(e) => { e.target.style.display = 'none'; }} />
          
          {/* Floating skill cards around character */}
          <div className="floating-card card-1">Dashboard</div>
          <div className="floating-card card-2">Product Design</div>
          <div className="floating-card card-3">Design system</div>
          <div className="floating-card card-4">Graphic Designer</div>
          <div className="floating-card card-5">WireFrame</div>
          <div className="floating-card card-6">UI/UX Designer</div>
          <div className="floating-card card-7">Prototype</div>
          <div className="floating-card card-8">Landing Page</div>
        </div>
        <div className="content-container">
          <div className="hero-top">
            <div className="hello-badge">Hello!</div>
            <h1 className="main-title">
              I'm <span className="name-highlight">Manojguru</span>,<br />
              UIUX Designer
            </h1>
          </div>

          <div className="hero-content">
            <div className="hero-left">
              <div className="hero-intro">
                <span className="quote-mark">"</span>
                <p>I design intuitive, user-centered digital experiences by combining UX principles,
                    research-driven thinking, and clean visual design to solve real product problems
                    across web and mobile platforms.</p>
              </div>
            </div>

            <div className="hero-right">
              {/* <div className="hero-image-container" ref={heroImageRef}>
                <div className="doodle doodle-1"></div>
                <div className="doodle doodle-2"></div>
                <div className="doodle doodle-3"></div>
                <div className="label-tag label-graphic">Graphic Designer</div>
                <div className="label-tag label-uiux">UI/UX Designer</div>
                <div className="hire-badge">✦ HIRE ME ✦ HIRE ME ✦</div>
              </div> */}
            </div>
          </div>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => scrollToSection('projects')}>
              Portfolio <span>↗</span>
            </button>
            <button className="btn-secondary" onClick={() => window.open('https://drive.google.com/file/d/1CAOSxeNcJ83Sds91zPY7HaPjTm3Ld39k/view?usp=drivesdk', '_blank')}>
              Resume <span>↗</span>
            </button>
          </div>
        </div>
      </section>

      {/* Skills Marquee */}
      <div className="skills-marquee">
        <div className="marquee-content">
          <span>✦ UX Design</span>
          <span>✦ Dashboard</span>
          <span>✦ Wireframe</span>
          <span>✦ User Research</span>
          <span>✦ UX Design</span>
          <span>✦ App Design</span>
          <span>✦ Dashboard</span>
          <span>✦ Wireframe</span>
          <span>✦ User Research</span>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="content-container">
          <div className="about-content">
            <div className="about-image" ref={aboutImageRef}>
              {/* Character sitting illustration */}
              <img src="/character-hero2.png" alt="About Character" className="about-character" 
                   onError={(e) => { e.target.style.display = 'none'; }} />
            </div>
            <div className="about-text">
              <h2 className="section-title">About Me</h2>
              <p className="about-description">
                I am a UI/UX Designer with hands-on experience in designing mobile applications, SaaS dashboards, and responsive websites. My work focuses on solving real user problems through structured UX thinking, clear information architecture, and clean, scalable interface design.

              </p>
              <p className="about-description">
                This portfolio showcases selected projects that reflect my ability to work across the end-to-end design process—from problem definition and user flows to high-fidelity UI and interaction design. My experience includes a structured UI/UX course and a 4-month internship, where I worked on real-world product and web design challenges.I enjoy simplifying complex problems into clear, functional design solutions and continuously improving my skills through practical projects and real product workflows.
              </p>
              <button className="btn-black" onClick={() => scrollToSection('contact')}>
                Let's talk with me <img src="/north_east.png" alt="arrow" style={{width: '20px', height: '20px'}} onError={(e) => { e.target.style.display = 'none'; }} />
              </button>
            </div>
          </div>
        </div>
      {/* Tools & Skills Section */}
      <section id="tools" className="section tools-section">
        <div className="content-container">
          <h2 className="section-title">Tools I Work With</h2>
          <p className="tools-subtitle">Design tools and technologies I use to bring ideas to life</p>
          <div className="tools-grid">
            <div className="tool-item">
              <div className="tool-icon">
                <img src="/Icons/figma.png" alt="Figma" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
              <span>Figma</span>
            </div>
            <div className="tool-item">
              <div className="tool-icon">
                <img src="/Icons/chatgpt.png" alt="ChatGPT" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
              <span>ChatGPT</span>
            </div>
            <div className="tool-item">
              <div className="tool-icon">
                <img src="/Icons/photoshop.png" alt="Photoshop" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
              <span>Photoshop</span>
            </div>
            <div className="tool-item">
              <div className="tool-icon">
                <img src="/Icons/gemini.png" alt="Gemini" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
              <span>Gemini</span>
            </div>
            <div className="tool-item">
              <div className="tool-icon">
                <img src="/Icons/framer.png" alt="Framer" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
              <span>Framer</span>
            </div>
            <div className="tool-item">
              <div className="tool-icon">
                <img src="/Icons/lottie.png" alt="Lottie" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
              <span>Lottie</span>
            </div>
            <div className="tool-item">
              <div className="tool-icon">
                <img src="/Icons/figjam.png" alt="FigJam" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
              <span>FigJam</span>
            </div>
            <div className="tool-item">
              <div className="tool-icon">
                <img src="/Icons/notion.png" alt="Notion" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
              <span>Notion</span>
            </div>
            <div className="tool-item">
              <div className="tool-icon">
                <img src="/Icons/canva.png" alt="Canva" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
              <span>Canva</span>
            </div>
            <div className="tool-item">
              <div className="tool-icon">
                <img src="/Icons/webflow.png" alt="Webflow" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
              <span>Webflow</span>
            </div>
          </div>
        </div>
      </section>
      </section>


      {/* Resume/Experience Section */}
      <section id="resume" className="section experience-section">
        <div className="content-container">
          <h2 className="section-title">Experience</h2>
          <div className="experience-list">
            <div className="experience-item">
              <h3>UI/UX Design Intern</h3>
              <p className="company">HakkuCorp • 2024-2025</p>
              <p>Contributed to real-world projects,  collaborated with experienced professionals, and demonstrated  
proficiency in UI/UX design principles. dedication, creativity,  and problem-solving skills have been 
commendable</p>
            </div>
            <div className="experience-item">
              <h3>Freelance Visual Designer - Poster Design & Video Editing</h3>
              <p className="company">Various Clients • 2023 - 2026</p>
              <p>Created social media posters and short promotional videos using CapCut. Worked with clients to deliver visually clear and engaging content based on requirements and feedback.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects-section">
        <div className="content-container">
          <div className="projects-header">
            <h2 className="section-title">
              Lets have a look at my <span className="orange-text">Projects</span>
            </h2>
            <button className="btn-orange" onClick={() => window.open('https://www.behance.net/manojgurugp3', '_blank')}>See All</button>
          </div>

          <div className="projects-grid">
            <div className="project-card"  onClick={() => window.open('http://figma.com/proto/iUyidIF70T28OeSV0yzPP8/Glamvera?node-id=8-916&t=Cy4PJFAROws7304R-1&scaling=scale-down-width&content-scaling=fixed&page-id=8%3A65&starting-point-node-id=8%3A916', '_blank')}>
              <div className="project-image glamvera-bg">
                <img src="/projects/Glamvera.jpg" alt="Glamvera Beauty Booking App" className="project-thumbnail-img" />
              </div>
              <div className="project-info">
                <h3>Glamvera – Beauty Booking App</h3>
                <p>Mobile app to discover, book, and manage beauty services with ease.</p>
                <p className="project-platform">Platform: Mobile App (iOS)</p>
                <div className="project-tags">
                  <span className="tag">Mobile UX</span>
                  <span className="tag">Booking Flow</span>
                  <span className="tag">Consumer App</span>
                  <span className="tag">UI Design</span>
                </div>
                <div className="project-buttons">
                  <button className="btn-case-study" onClick={() => window.open('https://www.figma.com/proto/iUyidIF70T28OeSV0yzPP8/Glamvera?node-id=1-51&scaling=scale-down-width&content-scaling=fixed&t=nqpwXnj06SDNaA4w-1', '_blank')}>View Case study →</button>
                  <button className="btn-prototype" onClick={() => window.open('http://figma.com/proto/iUyidIF70T28OeSV0yzPP8/Glamvera?node-id=8-916&t=Cy4PJFAROws7304R-1&scaling=scale-down-width&content-scaling=fixed&page-id=8%3A65&starting-point-node-id=8%3A916', '_blank')}>Mobile UI Prototype →</button>
                </div>
              </div>
            </div>

            <div className="project-card" onClick={() => window.open('https://www.figma.com/proto/tuXr5YY9fSXhug66ByqiY2/Bank-CRM?node-id=17-3&starting-point-node-id=17%3A3&scaling=scale-down-width&content-scaling=fixed&t=qHLz1StIGaahn1Tk-1', '_blank')}>
              <div className="project-image crm-bg">
                <img src="/projects/Bank CRM.jpg" alt="Enterprise Bank CRM Dashboard" className="project-thumbnail-img" />
              </div>
              <div className="project-info">
                <h3>Enterprise Bank CRM Dashboard</h3>
                <p>Internal CRM system to manage customers, KYC, transactions, and support workflows.</p>
                <p className="project-platform">Platform: Web Application (B2B SaaS)</p>
                <div className="project-tags">
                  <span className="tag">B2B SaaS</span>
                  <span className="tag">CRM Dashboard</span>
                  <span className="tag">Enterprise UX</span>
                  <span className="tag">UX Design</span>
                </div>
                <div className="project-buttons">
                  <button className="btn-case-study" onClick={() => window.open('https://www.figma.com/proto/tuXr5YY9fSXhug66ByqiY2/Bank-CRM?node-id=213-4305&scaling=scale-down-width&content-scaling=fixed&t=QlNuz3GWLDayaRKQ-1', '_blank')}>View Case study →</button>
                  <button className="btn-prototype" onClick={() => window.open('https://www.figma.com/proto/tuXr5YY9fSXhug66ByqiY2/Bank-CRM?node-id=17-3&starting-point-node-id=17%3A3&scaling=scale-down-width&content-scaling=fixed&t=qHLz1StIGaahn1Tk-1', '_blank')}>Web UI Prototype →</button>
                </div>
              </div>
            </div>

            <div className="project-card" onClick={() => window.open('https://www.figma.com/proto/RJEyc87u9oojm8b05n4xVc/UN-CHAOS?node-id=3-226&t=f9tjeE3fgFFiLIb7-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A226', '_blank')}>
              <div className="project-image unchange-bg">
                <img src="/projects/UN CHAOS.png" alt="Unchaos Sustainable Farming Platform" className="project-thumbnail-img" />
              </div>
              <div className="project-info">
                <h3>Unchaos – Sustainable Farming Investment Platform</h3>
                <p>Support local farms, organic produce, and traceable food from farm to table.</p>
                <p className="project-platform">Platform: Web</p>
                <div className="project-tags">
                  <span className="tag">e-commerce</span>
                  <span className="tag">Sustainability</span>
                  <span className="tag">Web Research</span>
                  <span className="tag">UI Design</span>
                </div>
                <div className="project-buttons">
                  <button className="btn-case-study" onClick={() => window.open('https://www.figma.com/proto/RJEyc87u9oojm8b05n4xVc/UN-CHAOS?node-id=3-226&t=f9tjeE3fgFFiLIb7-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A226', '_blank')}>View Website UI →</button>
                </div>
              </div>
            </div>

            <div className="project-card" onClick={() => window.open('https://www.figma.com/design/XyQ0kREmozadh7U8pUIXfS/Untitled?node-id=0-1&t=0vIy888hK509bN2l-1&fuid=1230051635339251056', '_blank')}>
              <div className="project-image textbook-bg">
                <img src="/projects/Marketplace.png" alt="Used Textbook Marketplace" className="project-thumbnail-img" />
              </div>
              <div className="project-info">
                <h3>Used Textbook Marketplace</h3>
                <p>Platform to buy, sell, and donate affordable textbooks while supporting students in need.</p>
                <p className="project-platform">Platform: Web</p>
                <div className="project-tags">
                  <span className="tag">Marketplace UX</span>
                  <span className="tag">e-Product</span>
                  <span className="tag">Community Platform</span>
                  <span className="tag">UI Design</span>
                </div>
                <div className="project-buttons">
                  <button className="btn-case-study" onClick={() => window.open('https://www.figma.com/design/XyQ0kREmozadh7U8pUIXfS/Untitled?node-id=0-1&t=0vIy888hK509bN2l-1&fuid=1230051635339251056', '_blank')}>View Website UI →</button>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image plugin-bg">
                <img src="/projects/UX Case Study.png" alt="UX Case Study Generator Figma Plugin" className="project-thumbnail-img" />
              </div>
              <div className="project-info">
                <h3>UX Case Study Generator – Figma Plugin</h3>
                <p>A custom Figma plugin I've built to auto-generate structured UX case study templates for faster documentation/built using AI-assisted development for faster iterations.</p>
                <div className="project-tags">
                  <span className="tag">Figma Plugin</span>
                  <span className="tag">AI & Automation</span>
                  <span className="tag">Productivity</span>
                  <span className="tag">UX Case study</span>
                </div>
                <div className="project-buttons">
                  <button className="btn-case-study" onClick={() => window.open('https://github.com/manojgurugp1-ui/UX-Case-Study-Template', '_blank')}>Try Live Link →</button>
                  <button className="btn-prototype" onClick={() => window.open('https://drive.google.com/file/d/1zy5c-AK0Z-x8hTGv5rwuFviF-53y6g5N/view?usp=sharing', '_blank')}>✦ Demo Video →</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="service" className="section services-section">
        <div className="content-container">
          <h2 className="section-title">Services</h2>
          <p className="services-subtitle">I design clear, usable digital products that solve real user and business problems.</p>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <img src="/Icons/UIUX.png" alt="UI/UX Design" />
              </div>
              <h3>UI/UX</h3>
              <p>Designing user experiences that make sense for both mobile products focused on usability, clarity, and intuitive design systems.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <img src="/Icons/product.png" alt="Product Design" />
              </div>
              <h3>Product / SaaS Design</h3>
              <p>End-to-end design for B2B SaaS platforms with complex workflows</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <img src="/Icons/Mobile.png" alt="Mobile App Design" />
              </div>
              <h3>Mobile App Design</h3>
              <p>Designing mobile-first apps with strong usability, clean interfaces, and visual clarity.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <img src="/Icons/GraphicDesign.png" alt="Graphic Design" />
              </div>
              <h3>Graphic Design</h3>
              <p>Creating clean and consistent visual assets that support branding, marketing, and digital products.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="content-container">
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-content">Ready to bring your ideas to life? Get in touch and let's create something amazing together.</p>
          
          <div className="contact-methods">
            <a href="mailto:manojgurugp1@gmail.com?subject=Project Inquiry&body=Hi Manojguru,%0D%0A%0D%0AI'd like to discuss a project with you." 
               className="contact-card">
              <div className="contact-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="#FF6B35" strokeWidth="2"/>
                  <path d="M3 7L12 13L21 7" stroke="#FF6B35" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <h3>Email Me</h3>
              <p>manojgurugp1@gmail.com</p>
            </a>

            <a href="tel:+916379172972" 
               className="contact-card">
              <div className="contact-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="#FF6B35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Call Me</h3>
              <p>+91 6379172972</p>
            </a>

            <a href="https://wa.me/6379172972?text=Hi%20Manojguru,%20I'd%20like%20to%20discuss%20a%20project%20with%20you" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="contact-card">
              <div className="contact-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="#FF6B35"/>
                </svg>
              </div>
              <h3>WhatsApp</h3>
              <p>Chat with me</p>
            </a>

            <a href="https://www.linkedin.com/in/manojguru-designer/" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="contact-card">
              <div className="contact-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" fill="#FF6B35"/>
                </svg>
              </div>
              <h3>LinkedIn</h3>
              <p>Let's connect</p>
            </a>
          </div>

          {/* <p className="contact-availability">Available for freelance projects and collaborations</p> */}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2026 Manojguru. All rights reserved.</p>
          <div className="social-links">
            <a href="https://www.linkedin.com/in/manojguru-designer/" target='_blank'>LinkedIn</a>
            <a href="https://www.behance.net/manojgurugp3" target='_blank'>Behance</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
