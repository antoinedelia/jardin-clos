import React from 'react';
import './Prices.css';
import { useTranslation } from 'react-i18next';
import MainLayout from '../MainLayout/MainLayout';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

function Prices() {
    const { t } = useTranslation();

    return (
        <MainLayout>
            <h1>{t("prices")}</h1>
            <TableContainer className='priceTable' component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>{t("room")}</TableCell>
                            <TableCell align="right">{t("price_night")}</TableCell>
                            <TableCell align="right">{t("extra_bed")}</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        <TableRow className='tableRow' key="heure-bleue" sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                            <TableCell component="th" scope="row">{t("heure_bleue")}</TableCell>
                            <TableCell align="right">90€</TableCell>
                            <TableCell align="right">{t("not_available")}</TableCell>
                        </TableRow>
                        <TableRow className='tableRow' key="air-temps" sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                            <TableCell component="th" scope="row">{t("air_temps")}</TableCell>
                            <TableCell align="right">90€</TableCell>
                            <TableCell align="right">20€</TableCell>
                        </TableRow>
                        <TableRow></TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
            <p className="breakfast">{t("includes_breakfast")}</p>
        </MainLayout>
    );
}

export default Prices;
