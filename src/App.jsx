import { useEffect, useState } from 'react';
import PageContent from './PageContent.jsx';
import '../style.css';

const TESTIMONIALS_KEY = 'yaourtma_testimonials_v1';
const MAX_TESTIMONIALS = 50;

function getStoredTestimonials() {
  try {
    const stored = JSON.parse(localStorage.getItem(TESTIMONIALS_KEY) || '[]');
    return Array.isArray(stored)
      ? stored.filter((item) => item?.name && item?.message)
      : [];
  } catch {
    return [];
  }
}

function App() {
  const [testimonials, setTestimonials] = useState(getStoredTestimonials);
  const [testimonialSubmitted, setTestimonialSubmitted] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [splashExiting, setSplashExiting] = useState(false);
  const [splashVisible, setSplashVisible] = useState(true);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setSplashExiting(true), 3200);
    const hideTimer = window.setTimeout(() => setSplashVisible(false), 3900);
    const nav = document.getElementById('nav');
    const handleScroll = () => {
      nav?.classList.toggle('scrolled', window.scrollY > 60);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    document.querySelectorAll('.react-page .fade').forEach((element) => {
      observer.observe(element);
    });

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  function handleSubmit(event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;

    if (form.id === 'tform') {
      event.preventDefault();
      const name = form.querySelector('#tname')?.value.trim().slice(0, 40) || '';
      const location = form.querySelector('#tloc')?.value.trim().slice(0, 60) || '';
      const message = form.querySelector('#tmessage')?.value.trim().slice(0, 600) || '';
      const rating = Number(form.querySelector('#trating')?.value || 5);

      if (!name || !message) {
        window.alert('Merci de remplir au minimum votre nom et votre avis.');
        return;
      }

      const updatedTestimonials = [
        ...testimonials,
        {
          id: `${Date.now()}-${Math.random().toString().slice(2)}`,
          name,
          location,
          rating,
          message,
          createdAt: new Date().toISOString(),
        },
      ].slice(-MAX_TESTIMONIALS);

      try {
        localStorage.setItem(TESTIMONIALS_KEY, JSON.stringify(updatedTestimonials));
      } catch {
        // Keep the new testimonial visible for this visit if storage is unavailable.
      }

      setTestimonials(updatedTestimonials);
      setTestimonialSubmitted(true);
      form.reset();
      window.setTimeout(() => setTestimonialSubmitted(false), 5000);
      return;
    }

    if (form.id === 'cform') {
      event.preventDefault();
      const firstName = form.querySelector('#fn')?.value.trim() || '';
      const email = form.querySelector('#em')?.value.trim() || '';
      const message = form.querySelector('#ms')?.value.trim() || '';

      if (!firstName || !email || !message) {
        window.alert('Merci de remplir au moins votre prénom, votre email et votre message.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        window.alert('Veuillez entrer une adresse email valide.');
        return;
      }

      const subject = encodeURIComponent(
        `Vita Délices : ${form.querySelector('#su')?.value || 'Message depuis le site YaourtMa'}`,
      );
      const body = encodeURIComponent(
        `De : ${firstName}\nEmail : ${email}\n\nMessage :\n${message}`,
      );
      window.location.href = `mailto:contact@yaourtma.tg?subject=${subject}&body=${body}`;
      setContactSubmitted(true);
    }
  }

  function handleNavLinksClick(event) {
    if (event.target.closest('a')) setMenuOpen(false);
  }

  return (
    <PageContent
      onSubmit={handleSubmit}
      onMenuToggle={() => setMenuOpen((isOpen) => !isOpen)}
      onNavLinksClick={handleNavLinksClick}
      menuOpen={menuOpen}
      splashExiting={splashExiting}
      splashVisible={splashVisible}
      testimonials={testimonials}
      testimonialSubmitted={testimonialSubmitted}
      contactSubmitted={contactSubmitted}
    />
  );
}

export default App;
