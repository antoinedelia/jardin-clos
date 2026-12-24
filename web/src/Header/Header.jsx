import './Header.css';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import usePageLinks from '../usePageLinks';

// Page names, also used as translation keys
const LINKS = ['home', 'house', 'rooms', 'surroundings', 'prices', 'contact'];

const LANGUAGES = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
];

function Header() {
  const { t } = useTranslation();
  const { lang, linkTo, translationOf } = usePageLinks();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = LINKS.map((name) => (
    <NavLink key={name} className="nav-link" to={linkTo(name)} end={name === 'home'} onClick={() => setMenuOpen(false)}>
      {t(name)}
    </NavLink>
  ));

  return (
    <header className="header">
      <div className="container header-content">
        <Link className="header-brand" to={linkTo('home')}>{t('jardin_clos')}</Link>

        <nav className="header-nav" aria-label={t('menu')}>{links}</nav>

        <div className="header-languages">
          {LANGUAGES.map(({ code, label }) => (
            <Link
              key={code}
              to={translationOf(code)}
              lang={code}
              hrefLang={code}
              aria-label={label}
              aria-current={lang === code ? 'true' : undefined}
            >
              {code.toUpperCase()}
            </Link>
          ))}
        </div>

        <IconButton
          className="header-menu-button"
          color="inherit"
          edge="end"
          aria-label={t('open_menu')}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <MenuIcon />
        </IconButton>
      </div>

      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <div className="menu">
          <IconButton
            className="menu-close"
            color="inherit"
            aria-label={t('close_menu')}
            onClick={() => setMenuOpen(false)}
          >
            <CloseIcon />
          </IconButton>
          <nav className="menu-nav" aria-label={t('menu')}>{links}</nav>
        </div>
      </Drawer>
    </header>
  );
}

export default Header;
