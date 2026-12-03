import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import BackgroundCanvas from './BackgroundCanvas';
import Header from './Header';
import { getPageConfig } from '../config/pages';

export default function Layout() {
  const { pathname } = useLocation();
  const cfg = getPageConfig(pathname);

  // Per-page <title> (each original HTML file had its own) + start every page at the top
  useEffect(() => {
    document.title = cfg.title;
    document.body.dataset.page = cfg.key;
    window.scrollTo(0, 0);
  }, [cfg.title, cfg.key]);

  return (
    <>
      <BackgroundCanvas zIndex={cfg.canvasZIndex} />
      <Header />
      <Outlet />
    </>
  );
}
