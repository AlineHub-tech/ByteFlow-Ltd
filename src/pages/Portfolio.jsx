import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronDown, ExternalLink, Play, Search, X } from 'lucide-react';
import '../styles/Portfolio.css';
import { projects } from '../data/portfolioData';
import { clientDesigns } from '../data/clientDesigns';

const graphicFiles = import.meta.glob('../assets/graphics/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default'
});
const reelFiles = import.meta.glob('../assets/reels/*.mp4', {
  eager: true,
  import: 'default'
});

const graphicTitles = {
  'ab.png': 'Every Child Deserves Hope',
  'aka.png': 'Grow With Us',
  'alone.png': 'You Are Not Alone',
  'ass.png': 'Assumption Day Greeting',
  'b5.png': 'ByteFlow Brand Introduction',
  'bites_01.png': 'Real Burgers, Real Taste',
  'bites_02.png': 'Freshly Battered, Made to Enjoy',
  'bites_03.png': 'Don’t Starve. Just Call!',
  'bites_04.png': 'Cheers to Good Cravings',
  'bites_05.png': 'Make It a Combo',
  'bites_06.png': 'Taste the Difference Today',
  'biteskigali.png': 'Kigali Bites Brand Poster',
  'bus.png': 'Build What Your Business Deserves',
  'byte.png': 'Did You Know? ByteFlow Design',
  'byteee.png': 'From Vision to Reality',
  'byteee1.png': 'Make It a Signature',
  'byteeeee.png': 'Client Projects Successfully Delivered',
  'ca.png': 'Ready to Attract More Customers?',
  'chap.png': 'Outdoor Photography Packages',
  'coffeee2.png': 'OneTop Coffee Brand Feature',
  'coffe_01.png': 'Special Coffee',
  'coffe_02.png': 'More Than Just Coffee',
  'coffe_03.png': 'Brewed with Purpose',
  'coffe_04.png': 'Premium Coffee',
  'coffe_05.png': 'Get Yours Now',
  'coffe_06.png': 'Smile & Enjoy Every Sip',
  'contact.png': 'Contact ByteFlow',
  'dece.png': 'December and November Seasonal Greeting',
  'fanta.png': 'Refresh with Fanta',
  'food_02.png': 'Cravings? We’ve Got You',
  'food_03.png': 'Premium Dining Experience',
  'food_04.png': 'Ready to Serve You',
  'fou.png': 'What We Do | A Better Tomorrow Foundation',
  'found.png': 'Make a Difference Today',
  'founda.png': 'Who We Are | Our Vision and Mission',
  'fous.png': 'Get in Touch | A Better Tomorrow Foundation',
  'god.png': 'Rwandan Inspirational Message',
  'grap.png': 'Creative Growth Campaign',
  'grow.png': 'Grow Your Brand',
  'indep day.png': 'Independence Day Greeting',
  'invitation.jpg': 'Wedding Invitation Suite',
  'jesus.png': 'Faith and Hope Message',
  'jesuss.png': 'A Helping Hand',
  'kigali_01.png': 'Kigali Bites Is Open',
  'kigali_02.png': 'Satisfy That Burger Craving',
  'kigali_03.png': 'Grab a Bite, Order Your Vibe',
  'kigali_04.png': 'Hot and Fast Delivery',
  'kigali_05.png': 'Bite into Happiness',
  'kigali_06.png': 'Kigali Bites Menu Feature',
  'lib day.png': 'Liberation Day Greeting',
  'lig.png': 'Upgrade Your Brand with Creative Design',
  'mess.png': 'Upgrade Your Brand',
  'mon.png': 'Motivational Monday',
  'Mother.png': 'Happy Mother’s Day',
  'new mo.png': 'Happy New Month',
  'neww.png': 'Happy August',
  'nov1.png': 'Happy November',
  'oct.png': 'September and October Seasonal Greeting',
  'price.png': 'Website Development Packages',
  'price2.png': 'Graphic Design Packages',
  'promo.png': 'Black Friday Promotion',
  'sep.png': 'Happy September',
  'step.png': 'Take Your Business Online',
  'sun.png': 'Happy Sunday',
  'umuganura.png': 'Umuganura Celebration',
  'weee.png': 'Design Your Vision',
  'weekend.png': 'The Weekend Is Here'
};

const titleFromFilename = (filename) => filename
  .replace(/\.[^.]+$/, '')
  .replace(/[_-]+/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()
  .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

const graphicCategory = (filename) => {
  const name = filename.toLowerCase();
  if (/^(bites_|biteskigali|kigali_)/.test(name)) return 'Kigali Bites';
  if (/^food_/.test(name)) return 'Kigeli Resto';
  if (/^(coffe_|coffeee)/.test(name)) return 'OneTopCoffee';
  if (/fanta/.test(name)) return 'Food & beverage';
  if (/jesus|god/.test(name)) return 'Faith & inspiration';
  if (/mother|indep|lib day|umuganura|invitation|^ass\.|new mo|neww|nov1|oct\.|sep\.|sun\.|mon\.|dece|weekend/.test(name)) return 'Events & greetings';
  if (/^ab\.|^fou|^found/.test(name)) return 'Foundation & community';
  if (/^chap/.test(name)) return 'Photography & media';
  if (/^byte|^b5\.|^alone/.test(name)) return 'Brand & design';
  if (/aka|bus|ca\.|grap|grow|price|promo|contact|^lig|mess|step|weee/.test(name)) return 'Business & promotion';
  return 'Graphic design';
};

const graphicDescription = (title, category) => {
  const purposeByCategory = {
    'Kigali Bites': 'Created for Kigali Bites, this food campaign uses the supplied product photography and promotional copy to present its menu, offers, and ordering information.',
    'Kigeli Resto': 'Created for Kigeli Resto, this restaurant design uses the supplied food imagery and promotional copy to present its dining offer and invite customers to order.',
    OneTopCoffee: 'Created for OneTopCoffee, this café design uses the supplied product imagery and brand identity to promote coffee, menu items, and customer ordering.',
    'Food & beverage': 'This food and beverage promotion uses product photography, a concise headline, and clear brand placement to present its offer.',
    'Faith & inspiration': 'This inspirational piece pairs its message with a composed layout and imagery suited to reflective, community-facing sharing.',
    'Events & greetings': 'This occasion-led design gives its seasonal or event message a clear typographic hierarchy and celebratory visual treatment.',
    'Foundation & community': 'This foundation communication uses people-focused imagery and direct informational copy to explain community work and encourage awareness or support.',
    'Photography & media': 'This service card organizes photography offerings and package information into a scannable layout for prospective clients.',
    'Brand & design': 'This ByteFlow design or brand-awareness piece combines a recognizable identity with a concise message about creative work and services.',
    'Business & promotion': 'This business-facing promotional design presents a service, package, or practical next step through a clear headline and supporting detail.',
    'Graphic design': 'This finished graphic-design piece from ByteFlow’s supplied archive presents its subject through a composed layout and clear message hierarchy.'
  };
  return `${purposeByCategory[category]} “${title}” is the individual artwork in the gallery.`;
};

const graphics = Object.entries(graphicFiles)
  .map(([path, image]) => {
    const filename = path.split('/').pop();
    const title = graphicTitles[filename] || titleFromFilename(filename);
    const category = graphicCategory(filename);
    return { title, category, description: graphicDescription(title, category), image };
  })
  .sort((first, second) => first.title.localeCompare(second.title));

const reels = Object.entries(reelFiles)
  .map(([path, video]) => {
    const filename = path.split('/').pop().replace(/\.mp4$/i, '');
    const reelTitles = {
      aboutreel: 'Behind the Design',
      introreel: 'ByteFlow Intro',
      introreel2: 'ByteFlow Intro 2'
    };
    const title = reelTitles[filename.toLowerCase()] || titleFromFilename(filename);
    const isIntro = /intro/i.test(filename);
    const isAbout = /about/i.test(filename);
    const isServices = /services/i.test(filename);
    const category = isAbout
      ? 'Behind the Design'
      : isIntro
        ? 'ByteFlow introduction'
        : isServices
          ? 'Services showcase'
          : 'Creative reel';
    const description = isAbout
      ? 'A behind-the-scenes look at ByteFlow’s creative process.'
      : isIntro
        ? 'An introduction to ByteFlow Ltd.'
        : isServices
          ? 'A short overview of ByteFlow’s services.'
          : 'A creative video from ByteFlow’s supplied reel collection.';
    return { title, category, description, video };
  })
  .sort((first, second) => first.title.localeCompare(second.title, undefined, { numeric: true }));

const graphicCategories = ['All designs', ...new Set(graphics.map((graphic) => graphic.category))];
const clientCategories = ['All clients', ...new Set(clientDesigns.map((design) => design.clientName).filter(Boolean))];
const projectCategories = ['All projects', ...new Set(projects.map((project) => project.category))];
const reelCategories = ['All videos', ...new Set(reels.map((reel) => reel.category))];
const featuredProjectTitles = ['Imena Moves Kidz', 'ABT Hub System', 'OneTopCoffee'];
const featuredProjects = projects.filter((project) => featuredProjectTitles.includes(project.title));

const portfolioViews = {
  all: {
    eyebrow: 'ByteFlow Ltd · Selected work',
    heading: 'OUR WORK',
    description: 'A considered selection of our graphic design, client collaborations, digital projects, and video work.',
    action: 'Explore the collection',
    target: '#portfolio-graphics'
  },
  graphics: {
    eyebrow: 'Graphic design',
    heading: 'Visual work,',
    highlight: 'made with intent.',
    description: 'Browse selected designs from the ByteFlow archive, including collections for Kigali Bites, Kigeli Resto, and OneTopCoffee.',
    action: 'Browse designs',
    target: '#portfolio-graphics'
  },
  clients: {
    eyebrow: 'Client designs',
    heading: 'Creative work for',
    highlight: 'our partners.',
    description: 'Explore collaboration artwork and see partner names as identified in the supplied designs.',
    action: 'Browse client designs',
    target: '#portfolio-clients'
  },
  projects: {
    eyebrow: 'Web projects',
    heading: 'Digital projects,',
    highlight: 'built with purpose.',
    description: 'Explore website and platform work, with concise project summaries, detailed views, and links to the live sites.',
    action: 'Browse web projects',
    target: '#portfolio-projects'
  },
  reels: {
    eyebrow: 'Reels & videos',
    heading: 'Stories in',
    highlight: 'motion.',
    description: 'Watch ByteFlow introductions, Behind the Design, services videos, and creative reels without leaving the website.',
    action: 'Watch videos',
    target: '#portfolio-reels'
  }
};

const shortDescription = (description, maxLength = 142) => (
  description.length > maxLength ? `${description.slice(0, maxLength).trimEnd()}…` : description
);

const SectionHeading = ({ eyebrow, title, highlight, description, linkTo, linkText }) => (
  <div className="portfolio-section-heading">
    <div>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}{highlight && <><br /><span>{highlight}</span></>}</h2>
      {description && <p>{description}</p>}
    </div>
    {linkTo && <Link className="text-link" to={linkTo}>{linkText} <ArrowRight size={16} /></Link>}
  </div>
);

const CategoryFilter = ({ label, value, options, onChange }) => (
  <label className="portfolio-category-filter">
    <span>{label}</span>
    <span className="portfolio-category-select">
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
      <ChevronDown size={15} aria-hidden="true" />
    </span>
  </label>
);

const LoadMoreButton = ({ shown, total, onClick, noun }) => (
  shown < total && (
    <div className="portfolio-load-more">
      <span>Showing {shown} of {total}</span>
      <button type="button" className="button button-quiet" onClick={onClick}>
        See more {noun} <ArrowRight size={15} />
      </button>
    </div>
  )
);

const ProjectCard = ({ project, index, onDetails }) => (
  <article className="portfolio-project-card" style={{ '--card-index': index }}>
    <button
      type="button"
      className="portfolio-project-image"
      onClick={() => onDetails(project)}
      aria-label={`View ${project.title} project details`}
    >
      <img src={project.image} alt={`${project.title} project preview`} loading="lazy" decoding="async" />
    </button>
    <div className="portfolio-project-copy">
      <span className="portfolio-project-category">{project.category}</span>
      <h3>{project.title}</h3>
      <p>{shortDescription(project.description)}</p>
      <div className="portfolio-project-actions">
        <button type="button" onClick={() => onDetails(project)}>Project details <ArrowRight size={15} /></button>
        <a href={project.url} target="_blank" rel="noopener noreferrer">
          Live website <ExternalLink size={14} />
        </a>
      </div>
    </div>
  </article>
);

const PortfolioReelCard = ({ reel, index }) => {
  const videoRef = useRef(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (!('IntersectionObserver' in window)) {
      setShouldLoadVideo(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShouldLoadVideo(true);
        observer.disconnect();
      }
    }, { rootMargin: '220px' });

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="portfolio-reel-card" style={{ '--card-index': index }}>
      <div className="portfolio-reel-video">
        <video ref={videoRef} src={shouldLoadVideo ? reel.video : undefined} controls playsInline preload="metadata" aria-label={`${reel.title} video`} />
        <span className="portfolio-reel-tag"><Play size={12} fill="currentColor" /> {reel.category}</span>
      </div>
      <div className="portfolio-reel-copy">
        <h3>{reel.title}</h3>
        <p>{reel.description}</p>
      </div>
    </article>
  );
};

const Portfolio = ({ view = 'all' }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeProject, setActiveProject] = useState(null);
  const [activeGraphic, setActiveGraphic] = useState(null);
  const [projectCategory, setProjectCategory] = useState('All projects');
  const [activeGraphicCategory, setActiveGraphicCategory] = useState('All designs');
  const [activeClientCategory, setActiveClientCategory] = useState('All clients');
  const [activeReelCategory, setActiveReelCategory] = useState('All videos');
  const [searchQuery, setSearchQuery] = useState('');
  const [graphicLimit, setGraphicLimit] = useState(8);
  const [clientLimit, setClientLimit] = useState(6);
  const [reelLimit, setReelLimit] = useState(4);
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const matchesSearch = (...values) => !normalizedSearch
    || values.filter(Boolean).some((value) => value.toLowerCase().includes(normalizedSearch));
  const viewContent = portfolioViews[view] || portfolioViews.all;
  const isOverview = view === 'all';
  const showProjects = isOverview || view === 'projects';
  const showGraphics = isOverview || view === 'graphics';
  const showClients = isOverview || view === 'clients';
  const showReels = isOverview || view === 'reels';

  const visibleProjects = projects.filter((project) => (
    (projectCategory === 'All projects' || project.category === projectCategory)
    && matchesSearch(project.title, project.category, project.description, project.services.join(' '))
  ));
  const overviewProjects = !normalizedSearch
    ? featuredProjects
    : visibleProjects;
  const projectsToShow = isOverview ? overviewProjects : visibleProjects;
  const visibleGraphics = graphics.filter((graphic) => (
    (activeGraphicCategory === 'All designs' || graphic.category === activeGraphicCategory)
    && matchesSearch(graphic.title, graphic.category, graphic.description)
  ));
  const visibleClientDesigns = clientDesigns.filter((design) => (
    (activeClientCategory === 'All clients' || design.clientName === activeClientCategory)
    && matchesSearch(design.title, design.clientName, design.description)
  ));
  const visibleReels = reels.filter((reel) => (
    (activeReelCategory === 'All videos' || reel.category === activeReelCategory)
    && matchesSearch(reel.title, reel.category, reel.description)
  ));
  const displayedGraphics = visibleGraphics.slice(0, graphicLimit);
  const displayedClientDesigns = visibleClientDesigns.slice(0, clientLimit);
  const displayedReels = visibleReels.slice(0, reelLimit);

  const closeProject = useCallback(() => {
    setActiveProject(null);
    if (searchParams.has('project')) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('project');
      setSearchParams(nextParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const requestedProject = searchParams.get('project');
    if (!requestedProject) {
      setActiveProject(null);
      return;
    }
    const project = projects.find((item) => item.title === requestedProject);
    if (project) setActiveProject(project);
  }, [searchParams]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        closeProject();
        setActiveGraphic(null);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [closeProject]);

  return (
    <div className="portfolio-page">
      <section className="page-hero portfolio-hero">
        <div className="container page-hero-content">
          <span className="eyebrow"><span className="eyebrow-dot" /> {viewContent.eyebrow}</span>
          {isOverview
            ? <h1>OUR WORK</h1>
            : <h1>{viewContent.heading}<br /><span>{viewContent.highlight}</span></h1>}
          <p>{viewContent.description}</p>
          <a className="button button-primary" href={viewContent.target}>
            {viewContent.action} {view === 'reels' ? <Play size={16} /> : <ArrowRight size={16} />}
          </a>
        </div>
      </section>

      <div className="container portfolio-search">
        <label htmlFor="portfolio-search"><Search size={16} /><span>Find a project or design</span></label>
        <input
          id="portfolio-search"
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search the collection"
        />
      </div>

      {showGraphics && (
        <section className="portfolio-category-section portfolio-graphics-section" id="portfolio-graphics">
          <div className="container">
            <SectionHeading
              eyebrow="01 · Graphic design"
              title="Ideas made visible."
              description="Flyers, posters, and brand-led creative from our graphics collection."
              linkTo={isOverview ? '/our-work/graphic-design' : undefined}
              linkText="View all designs"
            />
            <CategoryFilter
              label="Browse designs"
              value={activeGraphicCategory}
              options={graphicCategories}
              onChange={setActiveGraphicCategory}
            />
            {displayedGraphics.length ? (
              <div className="portfolio-graphics-grid">
                {displayedGraphics.map((graphic, index) => (
                  <button
                    type="button"
                    className="portfolio-graphic-card"
                    key={graphic.image}
                    onClick={() => setActiveGraphic(graphic)}
                    style={{ '--card-index': index }}
                    aria-label={`View ${graphic.title} at a larger size`}
                  >
                    <span className="portfolio-graphic-image"><img src={graphic.image} alt={graphic.title} loading="lazy" decoding="async" /></span>
                    <span className="portfolio-graphic-copy">
                      <span>{graphic.category}</span>
                      <strong>{graphic.title}</strong>
                    </span>
                  </button>
                ))}
              </div>
            ) : <p className="portfolio-empty-state">No designs match your search and selected category.</p>}
            <LoadMoreButton
              shown={displayedGraphics.length}
              total={visibleGraphics.length}
              onClick={() => setGraphicLimit((limit) => limit + 8)}
              noun="designs"
            />
          </div>
        </section>
      )}

      {showClients && (
        <section className="portfolio-category-section portfolio-clients-section" id="portfolio-clients">
          <div className="container">
            <SectionHeading
              eyebrow="02 · Client designs"
              title="Made in partnership."
              description="Client artwork, attributed only where the partner is identified in the supplied design."
              linkTo={isOverview ? '/our-work/client-designs' : undefined}
              linkText="View all client designs"
            />
            <CategoryFilter
              label="Browse clients"
              value={activeClientCategory}
              options={clientCategories}
              onChange={setActiveClientCategory}
            />
            {displayedClientDesigns.length ? (
              <div className="portfolio-client-grid">
                {displayedClientDesigns.map((design, index) => (
                  <button
                    type="button"
                    className="portfolio-graphic-card"
                    key={design.image}
                    onClick={() => setActiveGraphic(design)}
                    style={{ '--card-index': index }}
                    aria-label={`View ${design.clientName || design.title} client design at a larger size`}
                  >
                    <span className="portfolio-graphic-image"><img src={design.image} alt={`${design.clientName || 'Unattributed'} partner artwork`} loading="lazy" decoding="async" /></span>
                    <span className="portfolio-graphic-copy">
                      <span>Client design{design.clientName ? ` · ${design.clientName}` : ''}</span>
                      <strong>{design.title}</strong>
                    </span>
                  </button>
                ))}
              </div>
            ) : <p className="portfolio-empty-state">No client designs match your search and selected partner.</p>}
            <LoadMoreButton
              shown={displayedClientDesigns.length}
              total={visibleClientDesigns.length}
              onClick={() => setClientLimit((limit) => limit + 6)}
              noun="client designs"
            />
          </div>
        </section>
      )}

      {showProjects && (
        <section className="portfolio-category-section portfolio-projects-section" id="portfolio-projects">
          <div className="container">
            <SectionHeading
              eyebrow="03 · Web projects"
              title="Digital work, built to work."
              description="Selected websites and platforms with concise project details and live links."
              linkTo={isOverview ? '/our-work/web-projects' : undefined}
              linkText="View all web projects"
            />
            {!isOverview && (
              <CategoryFilter
                label="Browse projects"
                value={projectCategory}
                options={projectCategories}
                onChange={setProjectCategory}
              />
            )}
            {projectsToShow.length ? (
              <div className="portfolio-project-grid">
                {projectsToShow.map((project, index) => (
                  <ProjectCard key={project.title} project={project} index={index} onDetails={setActiveProject} />
                ))}
              </div>
            ) : <p className="portfolio-empty-state">No projects match your search and selected category.</p>}
          </div>
        </section>
      )}

      {showReels && (
        <section className="portfolio-category-section portfolio-reels-section" id="portfolio-reels">
          <div className="container">
            <SectionHeading
              eyebrow="04 · Reels & videos"
              title="Stories in motion."
              description="Watch ByteFlow introductions, Behind the Design, and more creative video work."
              linkTo={isOverview ? '/our-work/reels-videos' : undefined}
              linkText="View all videos"
            />
            <CategoryFilter
              label="Browse videos"
              value={activeReelCategory}
              options={reelCategories}
              onChange={setActiveReelCategory}
            />
            {displayedReels.length ? (
              <div className="portfolio-reel-grid">
                {displayedReels.map((reel, index) => (
                  <PortfolioReelCard reel={reel} index={index} key={reel.video} />
                ))}
              </div>
            ) : <p className="portfolio-empty-state">No videos match your search and selected category.</p>}
            <LoadMoreButton
              shown={displayedReels.length}
              total={visibleReels.length}
              onClick={() => setReelLimit((limit) => limit + 4)}
              noun="videos"
            />
            <a className="portfolio-instagram-link" href="https://www.instagram.com/byteflow_ltd" target="_blank" rel="noopener noreferrer">
              More on Instagram <ExternalLink size={15} />
            </a>
          </div>
        </section>
      )}

      {activeProject && (
        <div className="portfolio-modal-overlay" onClick={closeProject} role="presentation">
          <section className="portfolio-modal-content" role="dialog" aria-modal="true" aria-labelledby="portfolio-modal-title" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="portfolio-modal-close" onClick={closeProject} aria-label="Close project details"><X size={20} /></button>
            <img src={activeProject.image} alt={`${activeProject.title} project preview`} />
            <div className="portfolio-modal-copy">
              <span className="eyebrow">{activeProject.category}</span>
              <h2 id="portfolio-modal-title">{activeProject.title}</h2>
              <p>{activeProject.description}</p>
              {activeProject.liveSiteName && <p className="portfolio-live-site-note">Current live site identity: {activeProject.liveSiteName}</p>}
              <h3>Services delivered</h3>
              <ul>{activeProject.services.map((service) => <li key={service}>{service}</li>)}</ul>
              <div className="portfolio-modal-actions">
                <a className="button button-primary" href={activeProject.url} target="_blank" rel="noopener noreferrer">
                  View Live Website <ExternalLink size={16} />
                </a>
                <Link
                  className="button button-quiet"
                  to={`/contact?project=${encodeURIComponent(activeProject.title)}&service=${encodeURIComponent(activeProject.services[0])}`}
                  onClick={closeProject}
                >
                  Ask about a project <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </section>
        </div>
      )}

      {activeGraphic && (
        <div className="portfolio-modal-overlay" onClick={() => setActiveGraphic(null)} role="presentation">
          <section className="portfolio-modal-content portfolio-graphic-modal" role="dialog" aria-modal="true" aria-labelledby="portfolio-graphic-title" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="portfolio-modal-close" onClick={() => setActiveGraphic(null)} aria-label="Close design preview"><X size={20} /></button>
            <img src={activeGraphic.image} alt={activeGraphic.title} />
            <div className="portfolio-modal-copy">
              <span className="eyebrow">{activeGraphic.clientName || activeGraphic.category}</span>
              <h2 id="portfolio-graphic-title">{activeGraphic.title}</h2>
              <p>{activeGraphic.description}</p>
              <Link
                className="button button-primary"
                to={`/contact?project=${encodeURIComponent(activeGraphic.title)}&service=${encodeURIComponent(activeGraphic.clientName ? `Client design for ${activeGraphic.clientName}` : 'Graphic design and branding')}`}
                onClick={() => setActiveGraphic(null)}
              >
                Ask about this design <ArrowRight size={16} />
              </Link>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
