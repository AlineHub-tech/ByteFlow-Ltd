import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Code2,
  ExternalLink,
  Palette,
  Play,
  Quote,
  Video
} from 'lucide-react';
import '../styles/Home.css';
import introReel from '../assets/reels/introreel.mp4';
import aboutReel from '../assets/reels/aboutreel.mp4';
import introReel2 from '../assets/reels/introreel2.mp4';
import { projects } from '../data/portfolioData';
import { clientDesigns } from '../data/clientDesigns';

const services = [
  {
    title: 'Graphic Design',
    description: 'Brand identities and visual materials that help businesses communicate clearly.',
    icon: <Palette size={20} />
  },
  {
    title: 'Web Development',
    description: 'Responsive websites and digital products designed around real customer needs.',
    icon: <Code2 size={20} />
  },
  {
    title: 'Photography',
    description: 'Professional photography that gives brands considered, memorable visual content.',
    icon: <Camera size={20} />
  },
  {
    title: 'Videography',
    description: 'Video content and visual storytelling for brands, projects, and campaigns.',
    icon: <Video size={20} />
  }
];

const homeReels = [
  { name: 'ByteFlow Intro', video: introReel },
  { name: 'Behind the Design', video: aboutReel },
  { name: 'ByteFlow Intro 2', video: introReel2 }
];

const featuredProjects = ['Imena Moves Kidz', 'ABT Hub System', 'OneTopCoffee']
  .map((title) => projects.find((project) => project.title === title))
  .filter(Boolean);

const caseStudyProjects = ['Chivucha Investment', 'LifeOS System']
  .map((title) => projects.find((project) => project.title === title))
  .filter(Boolean);

const featuredPartners = [
  'Kigali Bites',
  'OneTopCoffee',
  'Kigeli Resto',
  'Bella Fashion House',
  'Buy & Get',
  'Chivucha Investment'
]
  .map((name) => clientDesigns.find((design) => design.clientName === name))
  .filter(Boolean);

const shortDescription = (description) => (
  description.length > 148 ? `${description.slice(0, 145).trimEnd()}…` : description
);

const Home = () => (
  <div className="home-page">
    <section className="home-hero">
      <div className="container home-hero-layout">
        <div className="home-hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> ByteFlow Ltd · Kigali, Rwanda</span>
          <h1>We turn ideas into <span>digital experiences.</span></h1>
          <p className="home-hero-lead">
            We help businesses build stronger brands, useful websites, and visual stories that connect with people.
          </p>
          <div className="home-hero-actions">
            <Link to="/portfolio" className="button button-quiet">Explore Our Work <ArrowUpRight size={17} /></Link>
            <Link to="/contact" className="button button-primary">Get Started <ArrowRight size={17} /></Link>
          </div>
          <div className="home-hero-note"><Check size={15} /> Design, technology, and storytelling in one team</div>
        </div>

        <div className="hero-reel-composition" aria-label="ByteFlow introduction and creative video previews">
          <div className="hero-reel-main">
            <video src={homeReels[0].video} muted autoPlay loop playsInline preload="metadata" aria-label={`${homeReels[0].name} video preview`} />
            <span className="hero-reel-label"><Play size={13} fill="currentColor" /> {homeReels[0].name}</span>
          </div>
          <div className="hero-reel-side">
            {homeReels.slice(1).map((reel, index) => (
              <div className="hero-reel-mini" key={reel.name} style={{ animationDelay: `${index * 140}ms` }}>
                <video src={reel.video} muted loop playsInline preload="metadata" aria-label={`${reel.name} preview`} />
                <span>{reel.name}</span>
              </div>
            ))}
            <div className="hero-reel-caption"><span className="caption-mark">B.</span><span>Ideas made<br />visible.</span></div>
          </div>
        </div>
      </div>
      <a className="hero-scroll-hint" href="#about-byteflow"><span>Discover ByteFlow</span><ArrowDown size={15} /></a>
    </section>

    <section className="home-about-section section-space" id="about-byteflow">
      <div className="container home-about-layout">
        <div className="section-heading">
          <span className="eyebrow">About ByteFlow</span>
          <h2>Creative thinking.<br /><span>Practical technology.</span></h2>
          <p>ByteFlow Ltd is a creative and technology company based in Kigali, Rwanda. We bring design, development, and visual storytelling together to help businesses present their ideas clearly.</p>
          <Link to="/about" className="text-link">Learn more about ByteFlow <ArrowRight size={16} /></Link>
        </div>
        <div className="home-about-visual">
          <img src={projects.find((project) => project.title === 'OneTopCoffee')?.image} alt="OneTopCoffee website project preview" loading="lazy" decoding="async" />
          <span>Creative work, made for real businesses.</span>
        </div>
      </div>
    </section>

    <section className="home-services-section section-space" id="home-services">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <span className="eyebrow">Our services</span>
            <h2>Creative skills.<br /><span>Connected to your goals.</span></h2>
          </div>
          <Link to="/services" className="text-link">Explore services <ArrowRight size={16} /></Link>
        </div>
        <div className="home-service-grid">
          {services.map((service, index) => (
            <article className="home-service-card" key={service.title} style={{ '--card-index': index }}>
              <div className="home-service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link to="/services" aria-label={`Learn about ${service.title}`}><ArrowUpRight size={18} /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="home-featured-projects section-space">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <span className="eyebrow">Featured projects</span>
            <h2>Selected digital<br /><span>experiences.</span></h2>
          </div>
          <Link to="/our-work/web-projects" className="text-link">View all projects <ArrowRight size={16} /></Link>
        </div>
        <div className="home-featured-grid">
          {featuredProjects.map((project) => (
            <article className="home-featured-card" key={project.title}>
              <Link
                to={`/our-work/web-projects?project=${encodeURIComponent(project.title)}`}
                className="home-featured-image"
                aria-label={`View ${project.title} project details`}
              >
                <img src={project.image} alt={`${project.title} website preview`} loading="lazy" decoding="async" />
              </Link>
              <div className="home-featured-copy">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{shortDescription(project.description)}</p>
                <div className="home-featured-actions">
                  <Link to={`/our-work/web-projects?project=${encodeURIComponent(project.title)}`} className="text-link">
                    Project details <ArrowRight size={15} />
                  </Link>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title} live website`}>
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="home-partners-section section-space">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <span className="eyebrow">Our clients & partners</span>
            <h2>Good work is<br /><span>collaborative.</span></h2>
            <p>Partner identities shown in the supplied collaboration artwork.</p>
          </div>
          <Link to="/our-work/client-designs" className="text-link">Explore client designs <ArrowRight size={16} /></Link>
        </div>
        <div className="home-partner-grid">
          {featuredPartners.map((partner) => (
            <article className="home-partner-card" key={partner.clientName}>
              <div className="home-partner-art">
                <img src={partner.image} alt={`${partner.clientName} and ByteFlow partner artwork`} loading="lazy" decoding="async" />
              </div>
              <h3>{partner.clientName}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="home-testimonials-section section-space">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Testimonials</span>
          <h2>Trust is built<br /><span>through good work.</span></h2>
          <p>We publish client feedback only when it is genuine and approved for sharing.</p>
        </div>
        <div className="home-testimonials-empty">
          <Quote size={21} aria-hidden="true" />
          <div>
            <h3>Client stories are being gathered.</h3>
            <p>No approved testimonial was available to publish. If you have worked with ByteFlow, you can share your feedback with our team.</p>
            <Link to="/contact?service=Client%20testimonial&project=Client%20testimonial" className="text-link">
              Share your experience <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>

    <section className="home-case-studies-section section-space">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <span className="eyebrow">Case studies</span>
            <h2>Selected work,<br /><span>clearly explained.</span></h2>
            <p>Project descriptions and services below come from available project information. Client challenge statements and verified outcomes were not provided.</p>
          </div>
          <Link to="/our-work/web-projects" className="text-link">Browse web projects <ArrowRight size={16} /></Link>
        </div>
        <div className="home-case-study-grid">
          {caseStudyProjects.map((project) => (
            <article className="home-case-study-card" key={project.title}>
              <div className="home-case-study-heading">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
              </div>
              <div className="home-case-study-content">
                <div>
                  <span className="home-case-study-label">Project overview</span>
                  <p>{shortDescription(project.description)}</p>
                </div>
                <div>
                  <span className="home-case-study-label">ByteFlow services</span>
                  <p>{project.services.slice(0, 3).join(' · ')}</p>
                </div>
              </div>
              <Link
                to={`/our-work/web-projects?project=${encodeURIComponent(project.title)}`}
                className="text-link"
              >
                View project details <ArrowRight size={15} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="home-final-cta">
      <div className="container final-cta-inner">
        <span className="eyebrow">Start a project</span>
        <h2>Have an idea?<br />Let&apos;s make it happen.</h2>
        <p>Tell us what you have in mind. We&apos;re ready to help bring your vision to life.</p>
        <Link to="/contact" className="button button-light">Get started <ArrowRight size={17} /></Link>
      </div>
    </section>
  </div>
);

export default Home;
