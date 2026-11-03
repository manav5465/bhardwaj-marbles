import { Hero, Title, CTA } from '../components/UI';
import { services } from '../data/content';
import { Service } from '../components/Cards';

export default function Services() {
  return (
    <>
      <Hero tag="Capabilities" title="Where material intelligence meets craftsmanship." copy="We offer the technical range to turn a drawn detail, a raw slab or an ambitious gesture into resolved architecture." />
      <section className="section container">
        <Title tag="Our practice" title="Made for the details that define a space." />
        <div className="services">
          {services.map((x) => (
            <Service key={x.id} x={x} />
          ))}
        </div>
      </section>
      <section className="section why">
        <div className="container split">
          <div>
            <i>Precision in every plane</i>
            <h2>Custom fabrication is our natural language.</h2>
            <p>Our CNC-led process lets us produce exact curves, reliefs and repeatable patterns without losing stone’s tactile quality.</p>
          </div>
          <p className="goldline">Design collaboration<br />Material sampling<br />Fabrication drawings<br />Installation support</p>
        </div>
      </section>
      <CTA />
    </>
  );
}
