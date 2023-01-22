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
            "booking_conditions": "Booking conditions",
            "accepted_payment": "Accepted payment methods: <1>cash</1>.",
            "check_in": "<0>Check-in between 17h and 20h.</0> Possibility to arrive earlier or later on request.",
            "check_out": "<0>Check-out: 11AM.</0> You can of course leave your luggage for the day or enjoy the lounge waiting for your departure.",
            "non_smoking": "The Jardin Clos is completely <1>non-smoking</1>. It is possible to smoke in the garden.",
            "no_animals": "Pets are not allowed.",
            "toulouse": "Toulouse, the pink city",
            "surroundings_intro": "Close to our guest house, you can find beautiful places to visit in the surrounding area. Caujac is located near Toulouse, Carcassonne and Auterive.",
            "surroundings_toulouse": "Toulouse is the capital city of the southwestern French department of Haute-Garonne, as well as of the Occitanie region. It is the fourth-largest city in France.\n\nToulouse is the centre of the European aerospace industry, with the headquarters of Airbus.\n\nStade Toulousain of the Top 14 is considered one of the most successful rugby union clubs in all of Europe, having been crowned the Heineken Cup champions four times.\n\nA city with unique architecture made of pinkish terracotta bricks, which earned it the nickname la Ville Rose (“the Pink City”), Toulouse counts two UNESCO World Heritage Sites, the Canal du Midi (designated in 1996 and shared with other cities), and the Basilica of St. Sernin, the largest remaining Romanesque building in Europe, designated in 1998 because of its significance to the Santiago de Compostela pilgrimage route.\n\nThe city's gastronomic specialties include the Saucisse de Toulouse, a type of sausage, cassoulet Toulousain, a bean and pork stew, and garbure, a cabbage soup with poultry. Also, foie gras, the liver of an overfed duck or goose, is a delicacy mainly made in the Midi-Pyrénées.",
            "canal": "The canal du midi",
            "surroundings_canal": "The canal du Midi is a canal that connects the Garonne River to the Étang de Thau on the Mediterranean and along with the 193 km long Canal de Garonne forms the Canal des Deux Mers joining the Atlantic to the Mediterranean.\n\nIt is considered  to be one of the greatest construction works of the 17th century.\n\nIt was inscribed as a UNESCO World Heritage Site in 1996.",
            "carcassonne": "Carcassonne",
            "surroundings_carcassonne": "Carcassonne is a fortified French town in the Aude department.\n\nThe city is famous for the Cité de Carcassonne, a medieval fortress restored by the theorist and architect Eugène Viollet-le-Duc in 1853 and added to the UNESCO list of World Heritage Sites in 1997. Consequently, Carcassonne greatly profits from tourism but also counts manufacture and wine-making as some of its other key economic sectors.",
            "house": "The house",
            "room-blue-description": "Located upstairs, you will access your room via a little dressing where you can put your suitcases and hang your clothes.\n\nA 25m² room with a private bathroom and a little lounge. A bed of 160cm, solid oak floor.\n\nA bathroom of 9m² equipped with a large sink, a large shower and a toilet. Hairdryer, towels and bath robes are provided.",
            "room-time-description": "Grey and white tones for this 22m² room located upstairs, under the roof, which calls for a romantic break.\n\nDressing area to put bags and coats.\n\nA bed of 160cm. Solid oak floor and exposed beams.\n\nDirect access to a 9m² bathroom with a belle époque washbasin and bathtub, and a toilet. Hairdryer, bathrobes and towels are provided.\n\nAccess to an extra room with two 90cm beds (kids and teenagers).",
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
            "booking_conditions": "Conditions de réservation",
            "accepted_payment": "Paiements acceptés : <1>espèces</1>.",
            "check_in": "<0>Les arrivées se font de 17:00 à 20:00.</0> Possibilité d'arriver plus tôt ou plus tard sur demande.",
            "check_out": "<0>Départ : 11 heures.</0> Vous pourrez bien sur laisser vos bagages pour la journée ou profiter du salon en attendant votre départ.",
            "non_smoking": "Le Jardin Clos est entièrement <1>non-fumeur</1>. Il est possible de fumer dans le jardin.",
            "no_animals": "Nos amis les animaux ne sont pas admis.",
            "toulouse": "Toulouse, la ville rose",
            "surroundings_intro": "Près de notre maison d'hôtes, vous pourrez trouver aux alentours de magnifiques endroits à visiter. Caujac est situé près de Toulouse, de Carcassonne et d'Auterive.",
            "surroundings_toulouse": "Toulouse est une commune du Sud-Ouest et du Midi de la France.\n\nVille à l'architecture caractéristique des cités du Midi de la France, Toulouse est surnommée la « ville rose » en raison de la couleur du matériau de construction traditionnel local, la brique de terre cuite. Le développement de la culture de la violette de Toulouse au xixe siècle en fait un emblème de la ville et lui vaut le surnom de « cité des violettes ».\n\nToulouse est la capitale européenne de l'industrie aéronautique et spatiale avec les sites d'Airbus.\n\nLe sport emblématique de Toulouse est le rugby à XV, son club du Stade toulousain détenant le plus riche palmarès sur le plan national comme sur le plan continental.\n\nLe cassoulet et la saucisse sont les spécialités emblématiques de la gastronomie toulousaine.",
            "canal": "Le canal du midi",
            "surroundings_canal": "Le canal du Midi est un canal français qui relie la Garonne à la mer Méditerranée.\n\nReliant Toulouse à Sète, le canal du Midi est classé au Patrimoine mondial de l'Unesco depuis 1996.",
            "carcassonne": "Carcassonne",
            "surroundings_carcassonne": "La Cité de Carcassonne est un ensemble architectural médiéval qui se trouve dans la ville française de Carcassonne dans le département de l'Aude, région du Languedoc-Roussillon-Midi-Pyrénées. Cette cité médiévale fortifiée, dont les origines remontent à la période gallo-romaine, doit sa renommée à sa double enceinte, atteignant près de 3 km de longueur et comportant cinquante-deux tours, qui domine de manière spectaculaire la vallée de l'Aude. La Cité comprend également un château (le château comtal) et une basilique (la basilique Saint-Nazaire).\n\nLa Cité de Carcassonne est, depuis 1997, classée au patrimoine mondial de l'UNESCO.",
            "house": "La maison",
            "room-blue-description": "Située à l'étage, vous pénétrerez par un petit dressing où vous pourrez poser vos valises et suspendre vos vêtements.\n\nChambre de 25m² avec salle d'eau privative et petit salon. Grand lit en 160cm avec deux sommiers indépendants, plancher en chêne massif.\n\nSalle de bain de 9m² équipée d'une grande vasque, un WC et une douche à l'italienne. Sont mis à disposition un sèche-cheveux, serviettes et peignoirs de bain.",
            "room-time-description": "Tonalité de gris et de blanc pour cette chambre de 22m² située à l'étage, mansardée, qui invite à une pause romantique.\n\nCoin dressing pour poser valises et manteaux.\n\nGrand lit en 160 cm avec deux sommiers indépendants. Plancher chêne massif et poutre apparente.\n\nAccès direct à une salle de bain de 9m² avec lavabo belle époque, WC et baignoire ancienne en céramique. Sèche-cheveux, peignoirs et serviettes sont mis à disposition.\n\nAccès à une petite chambre supplémentaire avec deux lits en 90 cm (enfants et adolescents).",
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