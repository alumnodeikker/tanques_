"use client"
import { useState, useEffect } from 'react';

export default function Tiempo_V() {

    const [temperatura, setTemperatura] = useState("Cargando...")

    useEffect(() => {
        // Preparamos los datos para la llamada API
        const API_KEY = '5adc3c574dade8c0f8b3d097bd79c3c2'; // Estamos utilizando esta web: https://openweathermap.org/
        const lat = 42.85 // Latitud de Vitoria
        const lon = -2.67 // Longitud
        const url =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

        fetch(url)
            .then(res => res.json())
            .then(data => {
                console.log(data) // Importante el console.log() para ver los datos que no traemos de la API
                setTemperatura(data.main.temp);
            });
    }, []); // El array vacío significa: "Hazlo solo una vez al cargar la página por primera vez"

    return <p className=" p-2">Estado externo: {temperatura} ºC</p>

}



