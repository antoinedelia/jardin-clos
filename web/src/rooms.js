import blue1 from './images/rooms/room-blue-1.jpg?photo';
import blue2 from './images/rooms/room-blue-2.jpg?photo';
import blue3 from './images/rooms/room-blue-3.jpg?photo';
import blue4 from './images/rooms/room-blue-4.jpg?photo';
import blue5 from './images/rooms/room-blue-5.jpg?photo';
import blue6 from './images/rooms/room-blue-6.jpg?photo';

import time1 from './images/rooms/room-time-1.jpg?photo';
import time2 from './images/rooms/room-time-2.jpg?photo';
import time3 from './images/rooms/room-time-3.jpg?photo';
import time4 from './images/rooms/room-time-4.jpg?photo';
import time5 from './images/rooms/room-time-5.jpg?photo';
import time6 from './images/rooms/room-time-6.jpg?photo';

// Used by the home, rooms and prices pages. The id is the name
// of the room's page in pages.js; name, title, description, facts and the photo
// titles are translation keys.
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
      { img: blue1, title: 'photo_blue_1' },
      { img: blue2, title: 'photo_blue_2' },
      { img: blue3, title: 'photo_blue_3' },
      { img: blue4, title: 'photo_blue_4' },
      { img: blue5, title: 'photo_blue_5' },
      { img: blue6, title: 'photo_blue_6' },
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
      { img: time1, title: 'photo_time_1' },
      { img: time2, title: 'photo_time_2' },
      { img: time3, title: 'photo_time_3' },
      { img: time4, title: 'photo_time_4' },
      { img: time5, title: 'photo_time_5' },
      { img: time6, title: 'photo_time_6' },
    ],
  },
];

export default rooms;
