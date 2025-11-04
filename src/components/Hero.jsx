import { useEffect } from "react";
import "../styles/Hero.css";


export default function Hero() {
  useEffect(() => {
    const heroBg = document.querySelector(".hero-bg");

    const handleScroll = () => {
      if (heroBg) {
        const scrollPosition = window.scrollY * 0.1; // subtle parallax
        heroBg.style.transform = `translateY(${scrollPosition}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Fade-in animation on scroll (same logic as other pages)
    const elements = document.querySelectorAll("[data-animate='fade-in']");
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach(el => observer.observe(el));

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="hero" id="hero">
      {/* Background Layer */}
      <div className="hero-bg">
        {/* Background video */}
        <video autoPlay muted loop playsInline className="hero-video">
          <source src="./backs/vid.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Dark overlay */}
      <div className="hero-overlay"></div>

      {/* Text content */}
      <div className="hero-text" data-animate="fade-in">
        <h1>
          <span>Junkie Jitesh</span> <br /> THE EDITOR
        </h1>
        <p>
          I do videos and photo editing — Instagram reels, cinematic reels,
          transition edits, and all kinds of trending reels. I also do colour
          grading and aesthetic photo edits.
        </p>
        <p>Shot on iPhone 15 and edited on PC.</p>

        <div className="cta">
          <span>Shoot and Edited by : Junkie Jitesh</span>
          <button className="click-btn">click here</button>
        </div>
      </div>
    </section>
  );
}
