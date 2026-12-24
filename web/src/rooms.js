import blue1 from './images/rooms/room-blue-1.jpg';
import blue2 from './images/rooms/room-blue-2.jpg';
import blue3 from './images/rooms/room-blue-3.jpg';
import blue4 from './images/rooms/room-blue-4.jpg';
import blue5 from './images/rooms/room-blue-5.jpg';
import blue6 from './images/rooms/room-blue-6.jpg';

import time1 from './images/rooms/room-time-1.jpg';
import time2 from './images/rooms/room-time-2.jpg';
import time3 from './images/rooms/room-time-3.jpg';
import time4 from './images/rooms/room-time-4.jpg';
import time5 from './images/rooms/room-time-5.jpg';
import time6 from './images/rooms/room-time-6.jpg';

// Used by the home, rooms and prices pages. The id is the anchor on /rooms;
// name, title, description and facts are translation keys.
const rooms = [
  {
    id: 'room-blue',
    name: 'heure_bleue',
    title: 'room-blue',
    description: 'room-blue-description',
    size: '25 m²',
    price: '100 €',
    extraBed: null,
    facts: ['fact_bed', 'fact_shower'],
    images: [
      { img: blue1, title: 'Vue lit chambre' },
      { img: blue2, title: 'Vue chambre' },
      { img: blue3, title: 'Vue bureau' },
      { img: blue4, title: 'Vue salle de bain' },
      { img: blue5, title: 'Vue salle de bain 2' },
      { img: blue6, title: 'Vue lavabo' },
    ],
  },
  {
    id: 'room-time',
    name: 'air_temps',
    title: 'room-time',
    description: 'room-time-description',
    size: '22 m²',
    price: '100 €',
    extraBed: '20 €',
    facts: ['fact_bed', 'fact_bathtub', 'fact_extra_room'],
    images: [
      { img: time1, title: 'Vue lit' },
      { img: time2, title: 'Vue lit 2' },
      { img: time3, title: 'Vue bureau' },
      { img: time4, title: 'Vue canapé' },
      { img: time5, title: 'Vue salle de bain' },
      { img: time6, title: 'Vue baignoire' },
    ],
  },
];

export default rooms;
