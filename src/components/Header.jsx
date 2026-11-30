import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useContent } from '../i18n/LanguageContext.jsx';
import LanguageSwitch from './LanguageSwitch.jsx';

// on the home page the header floats see-through over the drone video, then fades
// to the normal solid bar once you scroll. every other page always gets the solid bar.
export default function Header() {
  const { content } = useContent();
  const { site } = content;
  const { pathname } = useLocation();
  const overHero = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef(null);

  // stays see-through until the bottom of the video has scrolled up behind the header
  useEffect(() => {
    if (!overHero) return;
    const onScroll = () => {
      const hero = document.querySelector('.hero-media');
      const header = ref.current;
      if (!hero || !header) return setScrolled(window.scrollY > 24);
      setScrolled(hero.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [overHero]);

  let className = 'site-header';
  if (overHero) className += scrolled ? ' site-header--overlay is-solid' : ' site-header--overlay';

  return (
    <header ref={ref} className={className}>
      <div className="header-top wrap">
        <Link to="/" className="brand">
          <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="7" />
            <path d="M4 21c4-3 8-3 12 0s8 3 12 0" />
            <circle cx="16" cy="11" r="3.5" />
          </svg>
          <span className="brand-text">
            <span className="brand-title">{site.projectTitle}</span>
            <span className="brand-tagline">{site.tagline}</span>
          </span>
        </Link>
        <LanguageSwitch />
      </div>
      <nav className="tabs" aria-label={content.site.navLabel}>
        <ul className="wrap">
          {site.nav.map((item) => (
            <li key={item.path}>
              <NavLink to={item.path} end={item.path === '/'}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}