import { Link } from "react-router-dom";
// import aboutBg from "../assets/about-bg.png";

export default function About() {
  return (
    <div className="about-page">
      <div className="about-img">{/* <img src={aboutBg} alt="" /> */}</div>

      <div className="about-content container">
        <h2>Don’t squeeze in a sedan when you could relax in a van.</h2>
        <p>
          Our mission is to enliven your road trip with the perfect travel van
          rental. Our vans are recertified before each trip to ensure your
          travel plans can go off without a hitch. (Hitch costs extra 😉)
        </p>
        <p>
          Our team is full of vanlife enthusiasts who know firsthand the magic
          of touring the world on 4 wheels.
        </p>

        <div className="explore-vans">
          <p>Your destination is waiting.</p>
          <p>Your van is ready.</p>
          <Link to="/vans" className="explore-vans-btn">
            Explore our vans
          </Link>
        </div>
      </div>
    </div>
  );
}
