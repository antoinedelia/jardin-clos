import React from 'react';
import './Rooms.css';
import MainLayout from '../MainLayout/MainLayout';
import Gallery from '../Gallery/Gallery';
import { useTranslation } from 'react-i18next';
import Divider from '@mui/material/Divider';

import blue1 from '../images/rooms/room-blue-1.jpg';
import blue2 from '../images/rooms/room-blue-2.jpg';
import blue3 from '../images/rooms/room-blue-3.jpg';
import blue4 from '../images/rooms/room-blue-4.jpg';
import blue5 from '../images/rooms/room-blue-5.jpg';
import blue6 from '../images/rooms/room-blue-6.jpg';

import time1 from '../images/rooms/room-time-1.jpg';
import time2 from '../images/rooms/room-time-2.jpg';
import time3 from '../images/rooms/room-time-3.jpg';
import time4 from '../images/rooms/room-time-4.jpg';
import time5 from '../images/rooms/room-time-5.jpg';
import time6 from '../images/rooms/room-time-6.jpg';

function Rooms() {
    const { t } = useTranslation();

    const itemDataBlue = [
        {
            img: blue1,
            title: 'Vue lit chambre',
        },
        {
            img: blue2,
            title: 'Vue chambre',
        },
        {
            img: blue3,
            title: 'Vue bureau',
        },
        {
            img: blue4,
            title: 'Vue salle de bain',
        },
        {
            img: blue5,
            title: 'Vue salle de bain 2',
        },
        {
            img: blue6,
            title: 'Vue lavabo',
        },
    ];

    const itemDataTime = [
        {
            img: time1,
            title: 'Vue lit',
        },
        {
            img: time2,
            title: 'Vue lit 2',
        },
        {
            img: time3,
            title: 'Vue bureau',
        },
        {
            img: time4,
            title: 'Vue canapé',
        },
        {
            img: time5,
            title: 'Vue salle de bain',
        },
        {
            img: time6,
            title: 'Vue baignoire',
        },
    ];

    return (
        <MainLayout>
            <h1>{t("rooms")}</h1>
            <h2 id='room-blue'>{t("room-blue")}</h2>
            <p className='left allow-breaklines'>{t("room-blue-description")}</p>
            <Gallery images={itemDataBlue} />
            <Divider />
            <h2 id='room-time'>{t("room-time")}</h2>
            <p className='left allow-breaklines'>{t("room-time-description")}</p>
            <Gallery images={itemDataTime} />
        </MainLayout>
    );
}

export default Rooms;