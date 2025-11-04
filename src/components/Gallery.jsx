import { useEffect } from "react";
import "../styles/Gallery.css";

export default function Gallery() {
  useEffect(() => {
    const galleryBg = document.querySelector(".gallery-bg");

    const handleScroll = () => {
      if (galleryBg) {
        const scrollPosition = window.scrollY * 0.2; // slow upward parallax
        galleryBg.style.transform = `translateY(-${scrollPosition}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Intersection Observer for fade-up animation
    const elements = document.querySelectorAll("[data-animate='fade-up']");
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
    <section className="gallery">
      {/* Background Image */}
      <div className="gallery-bg">
        <img src="./gallery-bg.jpg" alt="Gallery Background" />
      </div>

      {/* Gallery Text */}
      <div className="gallery-text" data-animate="fade-up">
        <h2>
          Portrait Photography &<br />
          Colour Graded Photos
        </h2>
      </div>

      {/* Gallery Photos */}
      <div className="gallery-photos">
        <img src="../backs/pf.png" alt="Photo 1" data-animate="fade-up" />
        <img src="../backs/ud.png" alt="Photo 2" data-animate="fade-up" />
        <img src="../backs/girls.png" alt="Photo 3" data-animate="fade-up" />
        <img src="../backs/sea.png" alt="Photo 4" data-animate="fade-up" />
        {/* Add more photos as needed */}
      </div>
    </section>
  );
}
