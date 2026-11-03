import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import Modal from '../components/Modal';
import { getServicePage, servicePages } from '../data/servicePages';
import { phone } from '../data/content';
import '../styles_services.css';
import '../styles_service_detail_responsive.css';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServicePage(slug);
  const [selectedImage, setSelectedImage] = useState(null);

  if (!service) return <Navigate to="/services" replace />;

  const relatedServices = service.related
    .map((relatedSlug) => servicePages.find((item) => item.slug === relatedSlug))
    .filter(Boolean)
    .slice(0, 3);

  return (
    <main className="service-detail">
      <section className="service-detail-hero">
        <img className="service-detail-hero-image" src={service.heroImage} alt={service.heroAlt} fetchPriority="high" />
        <div className="service-detail-hero-shade" />
        <div className="container service-detail-hero-content">
          <nav className="service-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span>
            <Link to="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{service.name}</span>
          </nav>
          <div className="service-detail-intro">
            <i>Stone, shaped with intention</i>
            <h1>{service.name}</h1>
            <p>{service.preview}</p>
            <Link className="btn service-detail-button" to="/contact">Enquire Now <FaArrowRight /></Link>
          </div>
        </div>
      </section>

      <section className="service-detail-about section">
        <div className="container service-detail-about-grid">
          <div className="service-detail-section-heading">
            <i>About the service</i>
            <h2>Material knowledge, made personal.</h2>
          </div>
          <div className="service-detail-copy">
            <p>{service.description}</p>
            <p>{service.approach}</p>
            <p>{service.process}</p>
          </div>
        </div>
      </section>

      <section className="service-detail-gallery section">
        <div className="container">
          <div className="service-detail-section-heading">
            <i>Material and detail</i>
            <h2>A closer look at {service.name.toLowerCase()}.</h2>
          </div>
          <div className="service-gallery-grid">
            {service.gallery.map((image, index) => (
              <button className="service-gallery-item" type="button" key={`${image.src}-${index}`} onClick={() => setSelectedImage(image)} aria-label={`Enlarge image: ${image.alt}`}>
                <img src={image.src} alt={image.alt} loading="lazy" width="1400" height="900" />
                <span>View detail</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="service-detail-features section">
        <div className="container">
          <div className="service-detail-section-heading">
            <i>Our approach</i>
            <h2>Considered at every stage.</h2>
          </div>
          <div className="service-feature-grid">
            {service.features.map((feature, index) => (
              <article className="service-feature" key={feature}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{feature}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-detail-applications section">
        <div className="container service-detail-app-grid">
          <div className="service-detail-section-heading">
            <i>Where it belongs</i>
            <h2>Applications</h2>
          </div>
          <ul>
            {service.applications.map((application) => <li key={application}>{application}</li>)}
          </ul>
        </div>
      </section>

      <section className="service-detail-showcase section">
        <div className="container">
          <div className="service-detail-section-heading">
            <i>Application studies</i>
            <h2>Ways this craft can shape a space.</h2>
            <p>Illustrative applications, tailored to the material and project brief.</p>
          </div>
          <div className="service-example-grid">
            {service.examples.map(([title, description], index) => (
              <article className="service-example" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-detail-cta">
        <div className="container">
          <i>Begin a conversation</i>
          <h2>Let’s create something exceptional.</h2>
          <p>Have a design in mind? Let’s discuss your requirements and explore the possibilities with Bhardwaj Marbles.</p>
          <div className="service-detail-actions">
            <Link className="btn" to="/contact">Enquire Now <FaArrowRight /></Link>
            <Link className="service-contact-link" to="/contact">Contact Us</Link>
            <a className="service-contact-link" href="tel:+919811823950">Call {phone}</a>
            <a className="service-contact-link" href="https://wa.me/919811823950">WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="service-detail-related section">
        <div className="container">
          <div className="service-detail-section-heading">
            <i>Continue exploring</i>
            <h2>Related services</h2>
          </div>
          <div className="related-service-grid">
            {relatedServices.map((related) => (
              <Link className="related-service" to={`/services/${related.slug}`} key={related.id}>
                <img src={related.img} alt="" loading="lazy" width="900" height="600" />
                <span>{related.name}<FaArrowRight /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Modal open={Boolean(selectedImage)} onClose={() => setSelectedImage(null)} title={selectedImage?.alt} largeImg={selectedImage?.src}>
        {selectedImage && <p>{selectedImage.alt}</p>}
      </Modal>
    </main>
  );
}