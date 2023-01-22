import React from 'react';
import MainLayout from '../MainLayout/MainLayout';
import { useTranslation } from 'react-i18next';

function Rooms() {
    const { t } = useTranslation();
    return (
        <MainLayout>
            <h1>{t("rooms")}</h1>
            <h2>{t("room-blue")}</h2>
            <p className='left allow-breaklines'>{t("room-blue-description")}</p>
            <h2>{t("room-time")}</h2>
            <p className='left allow-breaklines'>{t("room-time-description")}</p>
        </MainLayout>
    );
}

export default Rooms;
