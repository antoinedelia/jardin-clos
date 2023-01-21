import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// the translations
// (tip move them in a JSON file and import them,
// or even better, manage them separated from your code: https://react.i18next.com/guides/multiple-translation-files)
const resources = {
    en: {
        translation: {
            "jardin_clos": "Le Jardin Clos",
            "welcome": "Welcome to the Jardin Clos.",
            "description": "In the heart of a charming village of Lauragais, Hélène and Christophe welcome you in their guest house where you will find a nice atmosphere, suitable to calm and quietness.",
            "home": "Home",
            "rooms": "Rooms",
            "surroundings": "Surroundings",
            "prices": "Prices",
            "contact": "Contact",
            "room-blue": "Room l'Heure Bleue",
            "room-time": "Room l'Air du Temps",
            "room": "Room",
            "price_night": "Price for a night",
            "extra_bed": "Extra bed",
            "heure_bleue": "L'Heure Bleue",
            "air_temps": "L'Air du Temps",
            "not_available": "Not available",
            "includes_breakfast": "Prices include breakfast.",
            "Contact Us": "Contact Us",
            "Email": "Email:",
            "Phone": "Phone:",
            "Address": "Address:",
            "Access": "Access",
            "GPS": "GPS coordinates",
            "Latitude": "Latitude:",
            "Longitude": "Longitude:",
        }
    },
    fr: {
        translation: {
            "jardin_clos": "Le Jardin Clos",
            "welcome": "Bienvenue dans la chambre d'hôtes, le Jardin Clos.",
            "description": "Au cœur d'un charmant village du Lauragais du nom de Caujac, tout près d'Auterive et de Toulouse, Hélène et Christophe vous ouvrent les portes de leur maison d'hôtes et vous accueillent chaleureusement dans une ambiance raffinée, propice au calme et à la détente.",
            "home": "Accueil",
            "rooms": "Les chambres",
            "surroundings": "Alentours",
            "prices": "Tarifs",
            "contact": "Contact",
            "room-blue": "Chambre l'Heure Bleue",
            "room-time": "Chambre l'Air du Temps",
            "room": "Chambre",
            "price_night": "Prix par nuit",
            "extra_bed": "Lit supplémentaire",
            "heure_bleue": "L'Heure Bleue",
            "air_temps": "L'Air du Temps",
            "not_available": "Non disponible",
            "includes_breakfast": "Tarifs des chambres avec petit déjeuner compris.",
            "Contact Us": "Nous contacter",
            "Email": "Email :",
            "Phone": "Mobile :",
            "Address": "Adresse :",
            "Access": "Accès",
            "GPS": "Coordonnées GPS",
            "Latitude": "Latitude :",
            "Longitude": "Longitude :",
        }
    }
};

i18n
    .use(initReactI18next) // passes i18n down to react-i18next
    .init({
        resources,
        lng: "fr", // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
        // you can use the i18n.changeLanguage function to change the language manually: https://www.i18next.com/overview/api#changelanguage
        // if you're using a language detector, do not define the lng option

        interpolation: {
            escapeValue: false // react already safes from xss
        }
    });

export default i18n;