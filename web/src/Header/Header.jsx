import './Header.css';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router-dom';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';

const LINKS = [
  { to: '/', label: 'home' },
  { to: '/house', label: 'house' },
  { to: '/rooms', label: 'rooms' },
  { to: '/surroundings', label: 'surroundings' },
  { to: '/prices', label: 'prices' },
  { to: '/contact', label: 'contact' },
];

const LANGUAGES = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
];

function Header() {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = LINKS.map(({ to, label }) => (
    <NavLink key={to} className="nav-link" to={to} onClick={() => setMenuOpen(false)}>
      {t(label)}
    </NavLink>
  ));

  return (
    <header className="header">
      <div className="container header-content">
        <Link className="header-brand" to="/">{t('jardin_clos')}</Link>

        <nav className="header-nav" aria-label={t('menu')}>{links}</nav>

        <div className="header-languages">
          {LANGUAGES.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={label}
              aria-pressed={i18n.language === code}
              onClick={() => i18n.changeLanguage(code)}
            >
              {code.toUpperCase()}
            </button>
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
