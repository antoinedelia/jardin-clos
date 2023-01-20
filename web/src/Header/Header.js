import React from 'react';
import './Header.css';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, Outlet } from 'react-router-dom';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';



function Header() {
    const { t, i18n } = useTranslation();
    const [language, setLanguage] = useState(i18n.language);

    const changeLanguage = (lng) => {
        setLanguage(lng);
        i18n.changeLanguage(lng);
    };

    const lang_dict = {
        "fr": {
            "opposite": "en",
            "switch": "🇺🇸 / 🇬🇧",
        },
        "en": {
            "opposite": "fr",
            "switch": "🇫🇷",
        },
    }

    const [anchorEl, setAnchorEl] = React.useState(null);

    function handleClick(event) {
        if (anchorEl !== event.currentTarget) {
            setAnchorEl(event.currentTarget);
        }
    }

    function handleClose() {
        setAnchorEl(null);
    }

    return (
        <div className="Header">
            <header>
                <nav>
                    <NavLink className="link" to="/">{t('home')}</NavLink>
                    <NavLink className="link" to="/rooms"
                        aria-owns={anchorEl ? "simple-menu" : undefined}
                        aria-haspopup="true"
                        onClick={handleClick}
                        onMouseOver={handleClick}>{t('rooms')}</NavLink>
                    <Menu
                        id="simple-menu"
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleClose}
                        MenuListProps={{ onMouseLeave: handleClose }}
                    >
                        <MenuItem className="link" onClick={handleClose} component={NavLink} to="/room-blue">
                            {t('room-blue')}
                        </MenuItem>
                        <MenuItem className="link" onClick={handleClose} component={NavLink} to="/room-time">
                            {t('room-time')}
                        </MenuItem>
                    </Menu>
                    <NavLink className="link" to="/surroundings">{t('surroundings')}</NavLink>
                    <NavLink className="link" to="/prices">{t('prices')}</NavLink>
                    <NavLink className="link" to="/contact">{t('contact')}</NavLink>
                    <button className='langButton' onClick={() => changeLanguage(lang_dict[language]["opposite"])}>{lang_dict[language]["switch"]}</button>
                </nav>
            </header>
            <Outlet />
        </div>
    );
}

export default Header;
