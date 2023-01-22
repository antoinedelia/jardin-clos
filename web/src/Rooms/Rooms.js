import React from 'react';
import './Rooms.css'
import MainLayout from '../MainLayout/MainLayout';
import { useTranslation } from 'react-i18next';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import Box from '@mui/material/Box';
import { maxHeight } from '@mui/system';
import Divider from '@mui/material/Divider';

function Rooms() {
    const { t } = useTranslation();

    const itemDataBlue = [
        {
            img: require('../images/rooms/room-blue-1.jpg'),
            title: 'Vue lit chambre',
        },
        {
            img: require('../images/rooms/room-blue-2.jpg'),
            title: 'Vue chambre',
        },
        {
            img: require('../images/rooms/room-blue-3.jpg'),
            title: 'Vue bureau',
        },
        {
            img: require('../images/rooms/room-blue-4.jpg'),
            title: 'Vue salle de bain',
        },
        {
            img: require('../images/rooms/room-blue-5.jpg'),
            title: 'Vue salle de bain 2',
        },
        {
            img: require('../images/rooms/room-blue-6.jpg'),
            title: 'Vue lavabo',
        },
    ]

    const itemDataTime = [
        {
            img: require('../images/rooms/room-time-1.jpg'),
            title: 'Vue lit',
        },
        {
            img: require('../images/rooms/room-time-2.jpg'),
            title: 'Vue lit 2',
        },
        {
            img: require('../images/rooms/room-time-3.jpg'),
            title: 'Vue bureau',
        },
        {
            img: require('../images/rooms/room-time-4.jpg'),
            title: 'Vue canapé',
        },
        {
            img: require('../images/rooms/room-time-5.jpg'),
            title: 'Vue salle de bain',
        },
        {
            img: require('../images/rooms/room-time-6.jpg'),
            title: 'Vue baignoire',
        },
    ]

    function srcset(image, size, rows = 1, cols = 1) {
        return {
            src: `${image}?w=${size * cols}&h=${size * rows}&fit=crop&auto=format`,
            srcSet: `${image}?w=${size * cols}&h=${size * rows
                }&fit=crop&auto=format&dpr=2 2x`,
        };
    }

    return (
        <MainLayout>
            <h1>{t("rooms")}</h1>
            <h2>{t("room-blue")}</h2>
            <p className='left allow-breaklines'>{t("room-blue-description")}</p>
            <Box className='center' sx={{ display: { xs: 'none', md: 'flex' } }}>
                <ImageList sx={{ width: 800, height: maxHeight }} cols={3} rowHeight={200}>
                    {itemDataBlue.map((item) => (
                        <ImageListItem key={item.img}>
                            <img {...srcset(item.img, 164)} alt={item.title} loading="lazy" />
                        </ImageListItem>
                    ))}
                </ImageList>
            </Box>
            <Box className='center' sx={{ display: { xs: 'flex', md: 'none' } }}>
                <ImageList sx={{ width: 500, height: maxHeight }} cols={2} rowHeight={200}>
                    {itemDataBlue.map((item) => (
                        <ImageListItem key={item.img}>
                            <img {...srcset(item.img, 164)} alt={item.title} loading="lazy" />
                        </ImageListItem>
                    ))}
                </ImageList>
            </Box>
            <Divider />
            <h2>{t("room-time")}</h2>
            <p className='left allow-breaklines'>{t("room-time-description")}</p>
            <Box className='center' sx={{ display: { xs: 'none', md: 'flex' } }}>
                <ImageList sx={{ width: 800, height: maxHeight }} cols={3} rowHeight={200}>
                    {itemDataTime.map((item) => (
                        <ImageListItem key={item.img}>
                            <img {...srcset(item.img, 164)} alt={item.title} loading="lazy" />
                        </ImageListItem>
                    ))}
                </ImageList>
            </Box>
            <Box className='center' sx={{ display: { xs: 'flex', md: 'none' } }}>
                <ImageList sx={{ width: 500, height: maxHeight }} cols={2} rowHeight={200}>
                    {itemDataBlue.map((item) => (
                        <ImageListItem key={item.img}>
                            <img {...srcset(item.img, 164)} alt={item.title} loading="lazy" />
                        </ImageListItem>
                    ))}
                </ImageList>
            </Box>
        </MainLayout>
    );
}

export default Rooms;
