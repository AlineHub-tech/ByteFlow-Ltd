import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const pageMetadata = {
  '/': {
    title: 'ByteFlow Ltd | Creative Design, Web Development & Visual Storytelling',
    description: 'ByteFlow Ltd combines creative design, technology, and visual storytelling to help businesses communicate clearly and grow.'
  },
  '/about': {
    title: 'About ByteFlow Ltd | Creative Technology in Kigali',
    description: 'Learn about ByteFlow Ltd, a Kigali creative and technology company bringing design, web development, and visual storytelling together.'
  },
  '/services': {
    title: 'Creative & Digital Services | ByteFlow Ltd',
    description: 'Explore ByteFlow Ltd services in graphic design, web development, photography, videography, and digital creative solutions.'
  },
  '/our-work': {
    title: 'Our Work | ByteFlow Ltd Portfolio',
    description: 'Explore ByteFlow Ltd graphic design, client collaborations, web projects, and video reels.'
  },
  '/portfolio': {
    title: 'Our Work | ByteFlow Ltd Portfolio',
    description: 'Explore ByteFlow Ltd graphic design, client collaborations, web projects, and video reels.'
  },
  '/our-work/graphic-design': {
    title: 'Graphic Design Portfolio | ByteFlow Ltd',
    description: 'Browse graphic design, campaign artwork, and brand-led creative from ByteFlow Ltd.'
  },
  '/our-work/client-designs': {
    title: 'Client Designs | ByteFlow Ltd',
    description: 'Explore collaboration designs created by ByteFlow Ltd for its clients and partners.'
  },
  '/our-work/web-projects': {
    title: 'Web Projects | ByteFlow Ltd',
    description: 'Explore websites and digital platforms built by ByteFlow Ltd, with project details and live links.'
  },
  '/our-work/reels-videos': {
    title: 'Reels & Videos | ByteFlow Ltd',
    description: 'Watch ByteFlow Ltd introduction videos, Behind the Design, and creative reels.'
  },
  '/team': {
    title: 'Our Team | ByteFlow Ltd',
    description: 'Meet the ByteFlow Ltd team working across design, technology, and visual storytelling.'
  },
  '/contact': {
    title: 'Contact ByteFlow Ltd | Start a Project',
    description: 'Contact ByteFlow Ltd in Kigali to discuss a website, brand design, photography, videography, or another creative project.'
  },
  '/blog': {
    title: 'Insights | ByteFlow Ltd',
    description: 'Read ByteFlow Ltd insights on design, websites, branding, and digital experiences.'
  }
};

const ensureMeta = (selector, attributes) => {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
};

const SeoMetadata = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = pageMetadata[pathname] || pageMetadata['/blog'];
    const title = pathname.startsWith('/blog/') ? 'Article | ByteFlow Ltd' : metadata.title;
    document.title = title;
    ensureMeta('meta[name="description"]', { name: 'description', content: metadata.description });
    ensureMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    ensureMeta('meta[property="og:description"]', { property: 'og:description', content: metadata.description });
    ensureMeta('meta[property="og:url"]', { property: 'og:url', content: `${window.location.origin}${pathname}` });
    ensureMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    ensureMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: metadata.description });

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    const canonicalOrigin = new URL(canonical.href || window.location.origin).origin;
    canonical.href = `${canonicalOrigin}${pathname}`;
  }, [pathname]);

  return null;
};

export default SeoMetadata;
