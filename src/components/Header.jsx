import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Offcanvas from 'bootstrap/js/dist/offcanvas';
import { useTheme } from '../context/ThemeContext';
import { NAV, getPageConfig } from '../config/pages';

const cx = (...parts) => parts.filter(Boolean).join(' ');

export default function Header() {
  const { pathname } = useLocation();
  const cfg = getPageConfig(pathname);
  const { theme, toggleTheme } = useTheme();
  const offcanvasRef = useRef(null);

  const closeMenu = () => {
    if (offcanvasRef.current) Offcanvas.getOrCreateInstance(offcanvasRef.current).hide();
  };

  // The old site reloaded the page on every click (which closed the mobile menu);
  // in a single-page app we close it ourselves when the route changes.
  useEffect(() => {
    const el = offcanvasRef.current;
    const instance = el && Offcanvas.getInstance(el);
    if (instance) instance.hide();
  }, [pathname]);

  return (
    <header className={cfg.headerClass}>
      <div className="d-flex align-items-center justify-content-between px-3 py-2">
        <h1 className={cfg.h1Class}>{cfg.h1}</h1>

        {/* Desktop nav */}
        <nav className="d-none d-md-flex align-items-center">
          {NAV.map((item, i) => {
            const isLast = i === NAV.length - 1;
            const margin = !isLast || cfg.desktopLastHasMargin ? 'me-3' : '';
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cx(pathname === item.path && 'active', margin, cfg.desktopLinkClass)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="d-flex align-items-center">
          {/* Mobile offcanvas toggle */}
          <button
            className={cfg.hamburgerClass}
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNav"
            aria-controls="offcanvasNav"
          >
            ☰
          </button>
          <button id="themeToggle" className={cfg.toggleClass} onClick={toggleTheme}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>

      {/* Offcanvas mobile nav */}
      <div
        className={cfg.offcanvasClass}
        tabIndex={-1}
        id="offcanvasNav"
        aria-labelledby="offcanvasNavLabel"
        style={cfg.offcanvasStyle}
        ref={offcanvasRef}
      >
        <div className="offcanvas-header">
          <h5 className={cfg.offcanvasTitleClass} id="offcanvasNavLabel">
            Menu
          </h5>
          <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
          <nav className={cfg.offcanvasNavClass}>
            {NAV.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={cx(
                    cfg.offcanvasLinkClass,
                    active && 'active',
                    active && cfg.highlightOffcanvasActive && 'fw-bold text-primary'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
