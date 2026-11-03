import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar, Footer, MobileBar } from './components/Shell';
import { servicePageMeta } from './data/servicePageMeta';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Materials = lazy(() => import('./pages/Materials'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Projects = lazy(() => import('./pages/Projects'));
const Catalogue = lazy(() => import('./pages/Catalogue'));
const Contact = lazy(() => import('./pages/Contact'));

const pageMeta = {
  '/': {
    title: 'Bhardwaj Marble Trading Co. | Timeless Luxury in Stone',
    description: 'Bhardwaj Marble Trading Co. offers premium marble, granite, onyx, and custom stone craftsmanship for homes, architects, and luxury projects.'
  },
  '/about': {
    title: 'About Bhardwaj Marble Trading Co. | Craftsmanship & Legacy',
    description: 'Learn about Bhardwaj Marble Trading Co., our stone craftsmanship heritage, and our premium work for luxury spaces and architectural projects.'
  },
  '/materials': {
    title: 'Luxury Materials | Marble, Granite, Onyx & More',
    description: 'Explore premium marble, granite, onyx, Corian, Kota stone, and bespoke stone surfaces suited to elegant interiors and architecture.'
  },
  '/services': {
    title: 'Stone Services | CNC, Inlay, Custom Fabrication & Design',
    description: 'Discover bespoke stone services including CNC work, marble inlay, custom fabrication, designer wall panels, and project execution.'
  },
  '/services/cnc-stone-carving': {
    title: 'CNC Stone Carving & Machining | Bhardwaj Marbles',
    description: 'Explore precision CNC stone carving by Bhardwaj Marbles, from dimensional panels and motifs to custom signage and architectural details.'
  },
  '/services/waterjet-cutting': {
    title: 'Waterjet Stone Cutting & Inlay | Bhardwaj Marbles',
    description: 'Discover waterjet cutting for intricate stone shapes, borders and marble inlay, planned and finished by Bhardwaj Marbles.'
  },
  '/services/mandir-carving': {
    title: 'Stone Mandir & Temple Carving | Bhardwaj Marbles',
    description: 'Plan a bespoke stone mandir with Bhardwaj Marbles, combining considered proportions, carved detail and carefully selected materials.'
  },
  '/services/table-tops': {
    title: 'Custom Marble & Stone Table Tops | Bhardwaj Marbles',
    description: 'Create a made-to-measure marble or stone tabletop with considered material selection, edge profiles and finishing from Bhardwaj Marbles.'
  },
  '/services/stone-nameplates': {
    title: 'Custom Stone Nameplates & Signage | Bhardwaj Marbles',
    description: 'Commission a custom stone nameplate or plaque with clear lettering, durable material and precision engraving from Bhardwaj Marbles.'
  },
  '/services/marble-inlay': {
    title: 'Marble Inlay & Stone Mosaics | Bhardwaj Marbles',
    description: 'Explore bespoke marble inlay for floors, tabletops and wall features, combining carefully selected stones and precise assembly.'
  },
  '/services/designer-wall-panels': {
    title: 'Designer Stone Wall Panels | Bhardwaj Marbles',
    description: 'Shape a distinctive interior with custom stone wall panels, selected finishes and coordinated detailing from Bhardwaj Marbles.'
  },
  '/services/marble-flooring': {
    title: 'Luxury Marble Flooring & Installation | Bhardwaj Marbles',
    description: 'Plan premium marble flooring with slab selection, pattern layout, precise installation and finishing from Bhardwaj Marbles.'
  },
  '/services/stone-design-consultation': {
    title: 'Stone Design & Material Consultation | Bhardwaj Marbles',
    description: 'Get guidance on stone selection, detailing and fabrication planning for your project from the Bhardwaj Marbles team.'
  },
  '/projects': {
    title: 'Projects | Premium Marble & Stone Work Portfolio',
    description: 'Browse our luxury project portfolio featuring designer stone applications, architectural surfaces, and custom craftsmanship.'
  },
  '/catalogue': {
    title: 'Catalogue | Bhardwaj Marble Trading Co. Collection',
    description: 'View the Bhardwaj Marble Trading Co. catalogue of premium stone collections, finishes, and designer material options.'
  },
  '/contact': {
    title: 'Contact Bhardwaj Marble Trading Co. | Enquire Today',
    description: 'Contact Bhardwaj Marble Trading Co. for premium stone supply, custom fabrication, and project consultations.'
  }
};
const serviceMeta = Object.fromEntries(
  Object.entries(servicePageMeta).map(([slug, meta]) => [`/services/${slug}`, meta])
);

function Top() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function SeoMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = pageMeta[pathname] ?? serviceMeta[pathname] ?? pageMeta['/'];
    document.title = meta.title;

    const setMeta = (selector, attributes) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement(selector.startsWith('meta') ? 'meta' : 'link');
        document.head.appendChild(element);
      }
      Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    };

    const canonical = `https://www.bhardwajmarbletradingco.in${pathname === '/' ? '' : pathname}`;
    setMeta('meta[name="description"]', { name: 'description', content: meta.description });
    setMeta('meta[name="robots"]', { name: 'robots', content: 'index, follow' });
    setMeta('link[rel="canonical"]', { rel: 'canonical', href: canonical });
    setMeta('meta[property="og:title"]', { property: 'og:title', content: meta.title });
    setMeta('meta[property="og:description"]', { property: 'og:description', content: meta.description });
    setMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: canonical });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <Top />
      <SeoMeta />
      <Navbar />
      <Suspense fallback={<div className="loader">Bhardwaj Marble Trading Co.</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/materials" element={<Materials />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/contact" element={<Contact />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <Footer />
      <MobileBar />
    </>
  );
}
