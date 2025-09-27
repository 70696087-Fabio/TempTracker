const claveApi = '144a3e8a4a10406bab432946252709';
const idioma = 'es';
const inpCiudad = document.getElementById('Input-ciudad');

async function obtenerClima(){
    const ciudad = inpCiudad.value;

    if (!ciudad) {
        alert('Por favor, ingrese el nombre de una ciudad.');
        return;
    }

    const apiClimaActual = `https://api.weatherapi.com/v1/current.json?q=${ciudad}&lang=${idioma}&key=${claveApi}`;

    const response = await fetch(apiClimaActual);
    let data = await response.json();
   
    mostrarClima(data);
}

function mostrarClima(data) {
    document.querySelector('.Clima-icono').src = "https:" + data.current.condition.icon;
    document.querySelector('.Clima-texto').innerHTML = data.current.condition.text;
    document.querySelector('.Temp').innerHTML = data.current.temp_c + '°C';
    document.querySelector('.Ciudad').innerHTML = data.location.name;
    document.querySelector('.Humedad').innerHTML = data.current.humidity + '%';
    document.querySelector('.Viento').innerHTML = data.current.wind_kph + ' km/h';

    document.getElementById('Clima-contenedor').style.display = 'block';
}




