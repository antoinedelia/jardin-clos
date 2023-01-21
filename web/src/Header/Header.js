import React from 'react';
import './Header.css';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MenuIcon from '@mui/icons-material/Menu';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';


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

    const [anchorElNav, setAnchorElNav] = React.useState(null);

    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };


    return (

        <div className="Header">
            <header>
                <nav>
                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        <NavLink className="link" to="/">{t('home')}</NavLink>
                        <NavLink className="link" to="/room-blue">{t('room-blue')}</NavLink>
                        <NavLink className="link" to="/room-time">{t('room-time')}</NavLink>
                        <NavLink className="link" to="/surroundings">{t('surroundings')}</NavLink>
                        <NavLink className="link" to="/prices">{t('prices')}</NavLink>
                        <NavLink className="link" to="/contact">{t('contact')}</NavLink>
                        <button className='langButton' onClick={() => changeLanguage(lang_dict[language]["opposite"])}>{lang_dict[language]["switch"]}</button>
                    </Box>
                    <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                        <IconButton
                            size="large"
                            aria-label="account of current user"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={handleOpenNavMenu}
                            color="inherit"
                        >
                            <MenuIcon />
                        </IconButton>
                        <Menu
                            id="menu-appbar"
                            anchorEl={anchorElNav}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'left',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'left',
                            }}
                            open={Boolean(anchorElNav)}
                            onClose={handleCloseNavMenu}
                            sx={{
                                display: { xs: 'block', md: 'none' },
                            }}
                        >
                            <MenuItem key="home" onClick={handleCloseNavMenu}>
                                <NavLink className="link" to="/">{t('home')}</NavLink>
                            </MenuItem>
                            <MenuItem key="room-blue" onClick={handleCloseNavMenu}>
                                <NavLink className="link" to="/room-blue">{t('room-blue')}</NavLink>
                            </MenuItem>
                            <MenuItem key="room-time" onClick={handleCloseNavMenu}>
                                <NavLink className="link" to="/room-time">{t('room-time')}</NavLink>
                            </MenuItem>
                            <MenuItem key="surroundings" onClick={handleCloseNavMenu}>
                                <NavLink className="link" to="/surroundings">{t('surroundings')}</NavLink>
                            </MenuItem>
                            <MenuItem key="prices" onClick={handleCloseNavMenu}>
                                <NavLink className="link" to="/prices">{t('prices')}</NavLink>
                            </MenuItem>
                            <MenuItem key="contact" onClick={handleCloseNavMenu}>
                                <NavLink className="link" to="/contact">{t('contact')}</NavLink>
                            </MenuItem>
                        </Menu>
                        <button className='langButton' onClick={() => changeLanguage(lang_dict[language]["opposite"])}>{lang_dict[language]["switch"]}</button>
                    </Box>
                </nav>
            </header>
        </div>
    );
}

export default Header;
