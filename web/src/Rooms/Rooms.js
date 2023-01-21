import React from 'react';
import MainLayout from '../MainLayout/MainLayout';
import { useTranslation } from 'react-i18next';

function Rooms() {
    const { t } = useTranslation();
    return (
        <MainLayout>
            <div>
                <h1>{t("rooms")}</h1>
            </div>
        </MainLayout>
    );
}

export default Rooms;
