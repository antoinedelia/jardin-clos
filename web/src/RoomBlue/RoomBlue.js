import React from 'react';
import MainLayout from '../MainLayout/MainLayout';
import { useTranslation } from 'react-i18next';

function RoomBlue() {
    const { t } = useTranslation();
    return (
        <MainLayout>
            <div>
                <h1>{t("room-blue")}</h1>
            </div>
        </MainLayout>
    );
}

export default RoomBlue;
