import React from 'react';
import './Prices.css';
import MainLayout from '../MainLayout/MainLayout';

function Prices() {
    return (
        <MainLayout>
            <div>
                <table className="easy-table easy-table-default" border="0">
                    <thead>
                        <tr>
                            <th>Room</th>
                            <th>Price for a night</th>
                            <th>Extra bed</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <a href="https://jardinclos.fr/room-l-heure-bleue/">L'Heure Bleue</a>
                            </td>
                            <td>
                                90€
                            </td>
                            <td>
                                Not available
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <a href="https://jardinclos.fr/room-l-air-du-temps/">L'Air du Temps</a>
                            </td>
                            <td>
                                90€
                            </td>
                            <td>
                                20€
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </MainLayout>
    );
}

export default Prices;
