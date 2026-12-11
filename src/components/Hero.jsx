import hero from '../image/hero.jpg';

function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>Enjoy Tasty Tea Every Day</h1>
        <p>Black, green and herbal tea from small farms. Pick your favourite and relax.</p>
        <a href="/" className="btn btn-green">Show More</a>
      </div>
      <img src={hero} alt="Mug of tea" />
    </section>
  );
}

export default Hero;
