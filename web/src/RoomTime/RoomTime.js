import React from 'react';
import MainLayout from '../MainLayout/MainLayout';
import { useTranslation } from 'react-i18next';

function RoomTime() {
    const { t } = useTranslation();
    return (
        <MainLayout>
            <div>
                <h1>{t("room-time")}</h1>
            </div>
        </MainLayout>
    );
}

export default RoomTime;
