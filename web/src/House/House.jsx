import React from 'react';
import MainLayout from '../MainLayout/MainLayout';
import Gallery from '../Gallery/Gallery';
import { useTranslation } from 'react-i18next';
import Divider from '@mui/material/Divider';

import lounge1 from '../images/house/lounge-1.jpg';
import lounge2 from '../images/house/lounge-2.jpg';
import lounge3 from '../images/house/lounge-3.jpg';
import lounge4 from '../images/house/lounge-4.jpg';
import lounge5 from '../images/house/lounge-5.jpg';
import lounge6 from '../images/house/lounge-6.jpg';
import lounge7 from '../images/house/lounge-7.jpeg';

import garden1 from '../images/house/garden-1.jpg';
import garden2 from '../images/house/garden-2.jpg';
import garden3 from '../images/house/garden-3.jpg';
import garden4 from '../images/house/garden-4.jpg';
import garden5 from '../images/house/garden-5.jpg';
import garden6 from '../images/house/garden-6.jpg';

function House() {
    const { t } = useTranslation();

    const itemDataLounge = [
        {
            img: lounge1,
            title: 'Salon - Canapé',
        },
        {
            img: lounge2,
            title: 'Salon - Télévision',
        },
        {
            img: lounge3,
            title: 'Salon - Baby-foot',
        },
        {
            img: lounge4,
            title: 'Coin bureau',
        },
        {
            img: lounge5,
            title: 'Coin bureau 2',
        },
        {
            img: lounge6,
            title: 'Baby-foot',
        },
        {
            img: lounge7,
            title: 'Cuisine - Petit-déjeuner',
        },
    ]

    const itemDataGarden = [
        {
            img: garden1,
            title: 'Piscine',
        },
        {
            img: garden2,
            title: 'Hamac',
        },
        {
            img: garden3,
            title: 'Fleurs',
        },
        {
            img: garden4,
            title: 'Entrée',
        },
        {
            img: garden5,
            title: 'Puits',
        },
        {
            img: garden6,
            title: 'Maison',
        },
    ]

    return (
        <MainLayout>
            <h1>{t("house")}</h1>
            <h2>{t("lounge")}</h2>
            <p className='left allow-breaklines'>{t("lounge_description")}</p>
            <Gallery images={itemDataLounge} />
            <Divider />
            <h2>{t("garden")}</h2>
            <p className='left allow-breaklines'>{t("garden_description")}</p>
            <Gallery images={itemDataGarden} />
        </MainLayout>
    );
}

export default House;