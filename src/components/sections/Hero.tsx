import { MercuryName } from '../background/MercuryName';

export const Hero = () => (
  <section className="mercury-hero" aria-labelledby="hero-name">
    <div className="mercury-stage">
      <div className="mercury-art">
        <h1 id="hero-name" className="mercury-fallback">Iago<br />Oliveira</h1>
        <MercuryName />
      </div>
    </div>
  </section>
);
