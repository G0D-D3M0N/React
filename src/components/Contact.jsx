
import { useEffect } from "react";
import "../styles/Contact.css";
import { FaInstagram, FaYoutube } from "react-icons/fa";

export default function Contact() {
  useEffect(() => {
    const contactBg = document.querySelector(".contact");
    const handleScroll = () => {
      if (contactBg) {
        const scrollY = window.scrollY * 0.2;
        contactBg.style.backgroundPositionY = `-${scrollY}px`;
      }
    };

    window.addEventListener("scroll", handleScroll);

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
      { threshold: 0.2 }
    );

    elements.forEach(el => observer.observe(el));
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="contact" id="contact">
     <div className="contact-right">
        <img src=".\backs\contact.png" alt="My Portrait" />
      </div>
      <div className="contact-left" data-animate="fade-in">
        <h2 className="title">This is me</h2>

        <div className="social-button instagram">
          <a
            href="https://www.instagram.com/junkiejiteshfilms/?utm_source=qr"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram className="icon" /> <span>follow</span>
          </a>
        </div>

        <div className="social-button youtube">
          <a
            href="https://www.youtube.com/@junkie_jitesh"
            target="_blank"
            rel="noreferrer"
          >
            <FaYoutube className="icon" /> <span>subscribe</span>
          </a>
        </div>

        <p className="note">click to follow / subscribe</p>
      </div>

      
    </section>
  );
}
