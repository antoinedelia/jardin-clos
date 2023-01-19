import './NavBar.css';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, Outlet } from 'react-router-dom';


function NavBar() {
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

    return (
        <div className="NavBar">
            <header>
                <nav>
                    <NavLink className="link" to="/">{t('home')}</NavLink>
                    <NavLink className="link" to="/rooms">{t('rooms')}</NavLink>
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

export default NavBar;
