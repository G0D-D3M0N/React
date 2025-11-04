import { useEffect } from "react";
import '../styles/Works.css';

export default function Works() {
  useEffect(() => {
    // Smooth upward parallax for background
    const handleScroll = () => {
      const worksBg = document.querySelector(".works-bg img");
      if (worksBg) {
        const scrollPosition = window.scrollY * 0.15; // slower for smooth effect
        worksBg.style.transform = `translateY(-${scrollPosition}px)`; 
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Intersection Observer for fade-up animation
    const elements = document.querySelectorAll("[data-animate='fade-up']");
    
    // Show immediately if already in viewport
    elements.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add("visible");
      }
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach(el => observer.observe(el));

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="works">
      <div className="works-bg">
        <img src="../backs/back.png" alt="Background" />
      </div>
      <div className="works-text" data-animate="fade-up">
        <h2>My Works.</h2>
        <div className="experience">
          <h3>MY EXPERIENCE</h3>
          <ul>
            <li>3+ years in editing</li>
            <li>Edit for YouTube channel</li>
            <li>100+ clients, 94% satisfaction</li>
          </ul>
          <a href="https://www.youtube.com/@junkie_jitesh" className="watch-btn">click to watch ➜</a>
        </div>
      </div>
    </section>
  );
}
