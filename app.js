const map = L.map('map').setView([23.6345, -102.5528], 5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors',
  maxZoom: 18
}).addTo(map);

// Datos por estado
const datosEstados = {
  "Aguascalientes": { cve: "01", poblacion: { 2020: 1.43, 2024: 1.51 }, pobreza: { 2020: 27.6, 2024: 23.8 }, escolaridad: { 2020: 10.3, 2024: 10.6 } },
  "Baja California": { cve: "02", poblacion: { 2020: 3.77, 2024: 3.98 }, pobreza: { 2020: 22.5, 2024: 13.4 }, escolaridad: { 2020: 10.2, 2024: 10.5 } },
  "Baja California Sur": { cve: "03", poblacion: { 2020: 0.80, 2024: 0.88 }, pobreza: { 2020: 27.6, 2024: 13.3 }, escolaridad: { 2020: 10.3, 2024: 10.6 } },
  "Campeche": { cve: "04", poblacion: { 2020: 0.93, 2024: 0.97 }, pobreza: { 2020: 50.5, 2024: 45.1 }, escolaridad: { 2020: 9.6, 2024: 9.9 } },
  "Coahuila": { cve: "05", poblacion: { 2020: 3.15, 2024: 3.31 }, pobreza: { 2020: 25.6, 2024: 18.2 }, escolaridad: { 2020: 10.4, 2024: 10.7 } },
  "Colima": { cve: "06", poblacion: { 2020: 0.73, 2024: 0.77 }, pobreza: { 2020: 26.7, 2024: 20.5 }, escolaridad: { 2020: 10.0, 2024: 10.3 } },
  "Chiapas": { cve: "07", poblacion: { 2020: 5.54, 2024: 5.82 }, pobreza: { 2020: 75.5, 2024: 67.4 }, escolaridad: { 2020: 7.8, 2024: 8.1 } },
  "Chihuahua": { cve: "08", poblacion: { 2020: 3.74, 2024: 3.91 }, pobreza: { 2020: 25.3, 2024: 17.6 }, escolaridad: { 2020: 10.0, 2024: 10.3 } },
  "Ciudad de México": { cve: "09", poblacion: { 2020: 9.21, 2024: 9.35 }, pobreza: { 2020: 32.6, 2024: 24.0 }, escolaridad: { 2020: 11.5, 2024: 11.8 } },
  "Durango": { cve: "10", poblacion: { 2020: 1.83, 2024: 1.91 }, pobreza: { 2020: 38.7, 2024: 34.3 }, escolaridad: { 2020: 9.7, 2024: 10.0 } },
  "Guanajuato": { cve: "11", poblacion: { 2020: 6.17, 2024: 6.42 }, pobreza: { 2020: 42.7, 2024: 33.0 }, escolaridad: { 2020: 9.0, 2024: 9.4 } },
  "Guerrero": { cve: "12", poblacion: { 2020: 3.54, 2024: 3.63 }, pobreza: { 2020: 66.4, 2024: 60.4 }, escolaridad: { 2020: 8.4, 2024: 8.7 } },
  "Hidalgo": { cve: "13", poblacion: { 2020: 3.08, 2024: 3.22 }, pobreza: { 2020: 50.8, 2024: 41.0 }, escolaridad: { 2020: 9.4, 2024: 9.7 } },
  "Jalisco": { cve: "14", poblacion: { 2020: 8.35, 2024: 8.73 }, pobreza: { 2020: 31.4, 2024: 21.8 }, escolaridad: { 2020: 9.9, 2024: 10.2 } },
  "México": { cve: "15", poblacion: { 2020: 16.99, 2024: 17.65 }, pobreza: { 2020: 48.9, 2024: 42.9 }, escolaridad: { 2020: 10.1, 2024: 10.4 } },
  "Michoacán": { cve: "16", poblacion: { 2020: 4.75, 2024: 4.92 }, pobreza: { 2020: 44.5, 2024: 41.7 }, escolaridad: { 2020: 8.6, 2024: 8.9 } },
  "Morelos": { cve: "17", poblacion: { 2020: 1.97, 2024: 2.05 }, pobreza: { 2020: 50.9, 2024: 41.1 }, escolaridad: { 2020: 9.8, 2024: 10.1 } },
  "Nayarit": { cve: "18", poblacion: { 2020: 1.24, 2024: 1.30 }, pobreza: { 2020: 30.4, 2024: 29.3 }, escolaridad: { 2020: 9.7, 2024: 10.0 } },
  "Nuevo León": { cve: "19", poblacion: { 2020: 5.78, 2024: 6.18 }, pobreza: { 2020: 24.3, 2024: 16.0 }, escolaridad: { 2020: 10.7, 2024: 11.0 } },
  "Oaxaca": { cve: "20", poblacion: { 2020: 4.13, 2024: 4.25 }, pobreza: { 2020: 61.7, 2024: 58.4 }, escolaridad: { 2020: 8.1, 2024: 8.4 } },
  "Puebla": { cve: "21", poblacion: { 2020: 6.58, 2024: 6.84 }, pobreza: { 2020: 62.4, 2024: 54.0 }, escolaridad: { 2020: 9.2, 2024: 9.5 } },
  "Querétaro": { cve: "22", poblacion: { 2020: 2.37, 2024: 2.55 }, pobreza: { 2020: 31.3, 2024: 21.7 }, escolaridad: { 2020: 10.5, 2024: 10.8 } },
  "Quintana Roo": { cve: "23", poblacion: { 2020: 1.86, 2024: 2.04 }, pobreza: { 2020: 47.5, 2024: 27.0 }, escolaridad: { 2020: 10.2, 2024: 10.5 } },
  "San Luis Potosí": { cve: "24", poblacion: { 2020: 2.82, 2024: 2.93 }, pobreza: { 2020: 42.8, 2024: 35.5 }, escolaridad: { 2020: 9.6, 2024: 9.9 } },
  "Sinaloa": { cve: "25", poblacion: { 2020: 3.03, 2024: 3.14 }, pobreza: { 2020: 28.1, 2024: 21.6 }, escolaridad: { 2020: 10.2, 2024: 10.5 } },
  "Sonora": { cve: "26", poblacion: { 2020: 2.94, 2024: 3.07 }, pobreza: { 2020: 29.9, 2024: 21.7 }, escolaridad: { 2020: 10.4, 2024: 10.7 } },
  "Tabasco": { cve: "27", poblacion: { 2020: 2.40, 2024: 2.48 }, pobreza: { 2020: 54.5, 2024: 46.5 }, escolaridad: { 2020: 9.7, 2024: 10.0 } },
  "Tamaulipas": { cve: "28", poblacion: { 2020: 3.53, 2024: 3.65 }, pobreza: { 2020: 34.9, 2024: 26.8 }, escolaridad: { 2020: 10.1, 2024: 10.4 } },
  "Tlaxcala": { cve: "29", poblacion: { 2020: 1.34, 2024: 1.40 }, pobreza: { 2020: 59.3, 2024: 52.5 }, escolaridad: { 2020: 9.8, 2024: 10.1 } },
  "Veracruz": { cve: "30", poblacion: { 2020: 8.06, 2024: 8.22 }, pobreza: { 2020: 58.6, 2024: 51.7 }, escolaridad: { 2020: 8.7, 2024: 9.0 } },
  "Yucatán": { cve: "31", poblacion: { 2020: 2.32, 2024: 2.44 }, pobreza: { 2020: 49.5, 2024: 38.8 }, escolaridad: { 2020: 9.6, 2024: 9.9 } },
  "Zacatecas": { cve: "32", poblacion: { 2020: 1.62, 2024: 1.67 }, pobreza: { 2020: 45.8, 2024: 44.2 }, escolaridad: { 2020: 9.2, 2024: 9.5 } }
};

let indicador = 'poblacion';
let anio = '2024';
let geojsonData = null;
let capaEstados = null;

function normalizar(nombre) {
  if (nombre.includes("Coahuila")) return "Coahuila";
  if (nombre.includes("Michoacán")) return "Michoacán";
  if (nombre.includes("Veracruz")) return "Veracruz";
  if (nombre === "Distrito Federal") return "Ciudad de México";
  return nombre;
}

function getColor(valor) {
  if (indicador === 'poblacion') {
    return valor > 10 ? '#1d4ed8' : valor > 6 ? '#3b82f6' : valor > 3 ? '#93c5fd' : '#dbeafe';
  }
  if (indicador === 'pobreza') {
    return valor > 55 ? '#b91c1c' : valor > 40 ? '#ef4444' : valor > 25 ? '#fca5a5' : '#fee2e2';
  }
  return valor > 10.5 ? '#15803d' : valor > 9.8 ? '#22c55e' : valor > 9.0 ? '#86efac' : '#dcfce7';
}

const leyenda = L.control({ position: 'bottomright' });
leyenda.onAdd = () => {
  const div = L.DomUtil.create('div', 'leyenda');
  div.id = 'leyenda-box';
  return div;
};
leyenda.addTo(map);

function actualizarLeyenda() {
  const box = document.getElementById('leyenda-box');
  if (!box) return;

  const rangos = indicador === 'poblacion'
    ? [['#dbeafe', '0 – 3 M'], ['#93c5fd', '3 – 6 M'], ['#3b82f6', '6 – 10 M'], ['#1d4ed8', '10+ M']]
    : indicador === 'pobreza'
    ? [['#fee2e2', '0 – 25%'], ['#fca5a5', '25 – 40%'], ['#ef4444', '40 – 55%'], ['#b91c1c', '55%+']]
    : [['#dcfce7', '0 – 9.0 años'], ['#86efac', '9.0 – 9.8 años'], ['#22c55e', '9.8 – 10.5 años'], ['#15803d', '10.5+ años']];

  box.innerHTML = `<strong>${indicador.toUpperCase()} (${anio})</strong><br>` +
    rangos.map(([color, texto]) => `<i style="background:${color}"></i>${texto}`).join('<br>');
}

// Fetch GeoJSON de estados de México
fetch('https://raw.githubusercontent.com/angelnmara/geojson/master/mexicoHigh.json')
  .then(res => res.json())
  .then(data => {
    geojsonData = data;
    dibujarEstados();
    actualizarLeyenda();
  });

function dibujarEstados() {
  if (capaEstados) map.removeLayer(capaEstados);

  capaEstados = L.geoJSON(geojsonData, {
    style: feature => {
      const nombre = normalizar(feature.properties.name);
      const val = datosEstados[nombre]?.[indicador]?.[anio] ?? 0;
      return {
        fillColor: getColor(val),
        weight: 1,
        color: '#374151',
        fillOpacity: 0.85
      };
    },
    onEachFeature: (feature, layer) => {
      const nombre = normalizar(feature.properties.name);
      const info = datosEstados[nombre];
      if (!info) return;

      const val = info[indicador][anio];
      layer.bindTooltip(`<strong>${nombre}</strong>: ${val}`);

      layer.on({
        mouseover: e => e.target.setStyle({ weight: 2.5, color: '#000000' }),
        mouseout: e => capaEstados.resetStyle(e.target),
        click: () => {
          document.getElementById('detalle').innerHTML = `
            <strong>${nombre}</strong> (Clave: ${info.cve})<br>
            Año: ${anio}<br>
            Población: ${info.poblacion[anio]} millones<br>
            Pobreza: ${info.pobreza[anio]}%<br>
            Escolaridad: ${info.escolaridad[anio]} años
          `;
        }
      });
    }
  }).addTo(map);
}

// Agrupamiento de universidades y hospitales
const cluster = L.markerClusterGroup();
const puntos = [
  { nombre: "ITSLP", tipo: "Universidad", lat: 22.0967, lng: -100.8925 },
  { nombre: "UASLP", tipo: "Universidad", lat: 22.1446, lng: -101.0147 },
  { nombre: "Hospital Central SLP", tipo: "Hospital", lat: 22.1419, lng: -101.0036 },
  { nombre: "UNAM", tipo: "Universidad", lat: 19.3322, lng: -99.1870 },
  { nombre: "IPN Zacatenco", tipo: "Universidad", lat: 19.5045, lng: -99.1469 },
  { nombre: "Hospital General de México", tipo: "Hospital", lat: 19.4133, lng: -99.1528 },
  { nombre: "UANL", tipo: "Universidad", lat: 25.7250, lng: -100.3134 },
  { nombre: "Hospital Universitario MTY", tipo: "Hospital", lat: 25.6897, lng: -100.3489 },
  { nombre: "UdeG", tipo: "Universidad", lat: 20.6748, lng: -103.3592 },
  { nombre: "Hospital Civil Guadalajara", tipo: "Hospital", lat: 20.6869, lng: -103.3414 }
];

puntos.forEach(p => {
  cluster.addLayer(L.marker([p.lat, p.lng]).bindPopup(`<strong>${p.nombre}</strong><br>${p.tipo}`));
});
map.addLayer(cluster);

document.getElementById('indicador').addEventListener('change', e => {
  indicador = e.target.value;
  dibujarEstados();
  actualizarLeyenda();
});

document.getElementById('anio').addEventListener('change', e => {
  anio = e.target.value;
  dibujarEstados();
  actualizarLeyenda();
});

document.getElementById('toggle-puntos').addEventListener('change', e => {
  if (e.target.checked) map.addLayer(cluster);
  else map.removeLayer(cluster);
});