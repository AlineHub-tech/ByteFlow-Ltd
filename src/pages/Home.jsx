import React, { useEffect, useRef } from 'react';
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
  Video
} from 'lucide-react';
import '../styles/Home.css';
import introReel from '../assets/reels/introreel.mp4';
import aboutReel from '../assets/reels/aboutreel.mp4';
import introReel2 from '../assets/reels/introreel2.mp4';
import creativeReel from '../assets/reels/reel2.mp4';
import { projects } from '../data/portfolioData';
import { clientDesigns } from '../data/clientDesigns';

const services = [
  {
    title: 'Graphic Design',
    target: '/services#service-graphic-design',
    description: 'Brand identities and visual materials that help businesses communicate clearly.',
    icon: <Palette size={20} />
  },
  {
    title: 'Web Development',
    target: '/services#service-web-development',
    description: 'Responsive websites and digital products designed around real customer needs.',
    icon: <Code2 size={20} />
  },
  {
    title: 'Photography',
    target: '/services#service-photography-videography',
    description: 'Professional photography that gives brands considered, memorable visual content.',
    icon: <Camera size={20} />
  },
  {
    title: 'Videography',
    target: '/services#service-photography-videography',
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

const highlightedProjects = ['Chivucha Investment', 'LifeOS System']
  .map((title) => projects.find((project) => project.title === title))
  .filter(Boolean);

const featuredPartners = clientDesigns
  .filter((design) => design.clientName && design.logo)

const shortDescription = (description) => (
  description.length > 148 ? `${description.slice(0, 145).trimEnd()}…` : description
);

const HomeReelVideo = ({ src, name }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const startPlayback = () => {
      const playback = video.play();
      if (playback) {
        playback.catch((error) => {
          if (error.name === 'NotAllowedError') video.controls = true;
          else if (error.name !== 'AbortError') console.error(`Unable to play ${name}`, error);
        });
      }
    };

    video.muted = true;
    if (video.readyState >= 3) startPlayback();
    else video.addEventListener('canplay', startPlayback, { once: true });

    return () => video.removeEventListener('canplay', startPlayback);
  }, [name, src]);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      defaultMuted
      autoPlay
      loop
      playsInline
      preload="auto"
      aria-label={`${name} video preview`}
      onError={(event) => console.error(`Failed to load ${name}`, event.currentTarget.error)}
    />
  );
};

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
            <Link to="/our-work" className="button button-quiet">Explore Our Work <ArrowUpRight size={17} /></Link>
            <Link to="/contact" className="button button-primary">Get Started <ArrowRight size={17} /></Link>
          </div>
          <div className="home-hero-note"><Check size={15} /> Design, technology, and storytelling in one team</div>
        </div>

        <div className="hero-reel-composition" aria-label="ByteFlow introduction and creative video previews">
          <div className="hero-reel-main">
            <HomeReelVideo src={homeReels[0].video} name={homeReels[0].name} />
            <span className="hero-reel-label"><Play size={13} fill="currentColor" /> {homeReels[0].name}</span>
          </div>
          <div className="hero-reel-side">
            {homeReels.slice(1).map((reel, index) => (
              <div className="hero-reel-mini" key={reel.name} style={{ animationDelay: `${index * 140}ms` }}>
                <HomeReelVideo src={reel.video} name={reel.name} />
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
          <p>ByteFlow Ltd combines creative design, technology, and visual storytelling to help businesses communicate clearly and grow.</p>
          <Link to="/about" className="text-link">Learn more about ByteFlow <ArrowRight size={16} /></Link>
        </div>
        <div className="home-about-visual">
          <HomeReelVideo src={creativeReel} name="ByteFlow creative reel" />
          <span>Creative thinking, brought to life.</span>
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
              <div className="home-service-icon" aria-hidden="true">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link to={service.target} aria-label={`Learn about ${service.title}`}><ArrowUpRight size={18} /></Link>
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
          <Link to="/our-work/web-projects" className="text-link home-view-all-projects">View all projects <ArrowRight size={16} /></Link>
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
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="home-live-link">
                      Visit live website <ExternalLink size={14} />
                    </a>
                  )}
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
            <p>Selected brands ByteFlow has supported across creative and digital projects.</p>
          </div>
          <Link to="/our-work/client-designs" className="text-link">Explore client designs <ArrowRight size={16} /></Link>
        </div>
        <div className="home-partner-card">
          <div className="home-partner-marquee">
            <div className="home-partner-track">
              <div className="home-partner-set">
                {featuredPartners.map((partner) => (
                  <div className="home-partner-logo" key={partner.clientName} title={partner.clientName}>
                    <img src={partner.logo} alt={`${partner.clientName} logo`} decoding="async" />
                  </div>
                ))}
              </div>
              <div className="home-partner-set home-partner-set-duplicate" aria-hidden="true">
                {featuredPartners.map((partner) => (
                  <div className="home-partner-logo" key={partner.clientName}>
                    <img src={partner.logo} alt="" decoding="async" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="home-case-studies-section section-space">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <span className="eyebrow">Project highlights</span>
            <h2>A closer look at<br /><span>selected work.</span></h2>
            <p>Factual summaries of selected platforms and the services they include.</p>
          </div>
          <Link to="/our-work/web-projects" className="text-link">Browse web projects <ArrowRight size={16} /></Link>
        </div>
        <div className="home-case-study-grid">
          {highlightedProjects.map((project) => (
            <article className="home-case-study-card" key={project.title}>
              <div className="home-case-study-heading">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
              </div>
              <div className="home-case-study-content">
                <div>
                  <span className="home-case-study-label">Project summary</span>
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

  </div>
);

export default Home;
