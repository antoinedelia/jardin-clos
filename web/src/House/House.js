import React from 'react';
import MainLayout from '../MainLayout/MainLayout';
import { useTranslation } from 'react-i18next';

function House() {
    const { t } = useTranslation();
    return (
        <MainLayout>
            <div>
                <h1>{t("house")}</h1>
            </div>
        </MainLayout>
    );
}

export default House;
