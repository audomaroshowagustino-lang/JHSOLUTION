// ===== CONFIGURACIÓN DE IMÁGENES =====
// Escribe aquí el nombre exacto del archivo (con su extensión) tal como lo tienes en tu PC.
// Las imágenes deben estar dentro de la carpeta "imagenes" de tu repositorio.
const IMAGENES = {
  "logo-comex":   "LOGOPGCOMEX.png",    // Logo COMEX
  "logo-sw":      "LOGOSHERWINWILLIAMS.png",       // Logo SW
  "bucket-comex": "LOGO-RP6.jpg",    // Cubeta Rp-6
  "bucket-sw":    "LOGO-PROMAX.jpg"  // Cubeta ProMax
};
const CARPETA_IMAGENES = "imagenes/";

const IVA = 0.16; // IVA del 16%
const r2 = n => Math.round(n * 100) / 100;
// Menor precio gana. "tipo": 'total' marca las filas de total del kit.
const datos = [
  { cat: "Precio base Resina (Componente A)", comex: 8660.34, sw: 7123.28 },
  { cat: "Precio base Catalizador (Componente B)", comex: 8863.79, sw: 3828.45 },
  { cat: "Precio base Kit", comex: 17524.13, sw: 10951.73 },
  { cat: "Precio con descuento (17%) (Componente A)", comex: 7144.78, sw: 5876.71 },
  { cat: "Precio con descuento (17%) (Componente B)", comex: 7312.63, sw: 3158.47 },
  { cat: "P. Desc. COMEX vs P. Desc. SW (Componente A)", comex: 3974.68, sw: 5876.71 },
  { cat: "P. Desc. COMEX vs P. Desc. SW (Componente B)", comex: 3385.83, sw: 3158.47 },
  { cat: "Precio Total Kit sin IVA", comex: 7360.51, sw: 9035.18, tipo: "total" },
  { cat: "Precio Total Kit con IVA (16%)", comex: r2(7360.51 * (1 + IVA)), sw: r2(9035.18 * (1 + IVA)), tipo: "total" }
];

const mxn = n => n.toLocaleString("es-MX", { style: "currency", currency: "MXN" });
const $ = s => document.querySelector(s);

// Tabla
datos.forEach(d => {
  const comexGana = d.comex < d.sw, swGana = d.sw < d.comex;
  const tr = document.createElement("tr");
  if (d.tipo) tr.className = "total";
  tr.innerHTML = `<td>${d.cat}</td>
    <td class="num ${comexGana ? "win" : swGana ? "lose" : ""}">${mxn(d.comex)}</td>
    <td class="num ${swGana ? "win" : comexGana ? "lose" : ""}">${mxn(d.sw)}</td>`;
  $("#tabla tbody").appendChild(tr);
});
$("#marcador").textContent = "Aunque en precio base es más caro el Rp-6, con el descuento ofertado representa la mejor opción.";

// Totales y ahorro
const sin = datos.find(d => d.cat.includes("sin IVA"));
const con = datos.find(d => d.cat.includes("con IVA"));
const ahorroSin = sin.sw - sin.comex, ahorroCon = con.sw - con.comex;
const pct = (ahorroSin / sin.sw) * 100;
const mejor = sin.comex < sin.sw ? "COMEX Rp-6" : "SW ProMax";
const comexMejor = sin.comex < sin.sw;

const card = (nombre, s, c, gana) => `<div class="total-card ${gana ? "win" : "lose"}">
  <h3>${nombre} ${gana ? "✅ MEJOR PRECIO" : "❌"}</h3>
  <div class="linea">${mxn(s)}</div><small>Sin IVA</small>
  <div class="linea">${mxn(c)}</div><small>Con IVA (16%)</small></div>`;
$("#totales").innerHTML = card("COMEX Rp-6", sin.comex, con.comex, comexMejor) +
                          card("SW ProMax", sin.sw, con.sw, !comexMejor);

const ivaAhorro = r2(Math.abs(ahorroSin) * IVA); // 16% de IVA sobre el ahorro
$("#ahorro").innerHTML = `Ahorro con <strong>${mejor}</strong><br>
  Sin IVA: <strong>${mxn(Math.abs(ahorroSin))}</strong><br>
  + IVA 16%: <strong>${mxn(ivaAhorro)}</strong><br>
  Con IVA: <strong>${mxn(Math.abs(ahorroCon))}</strong><br>
  <small>(Porcentaje de ahorro sobre el precio de SW: ${Math.abs(pct).toFixed(1)}%, igual con o sin IVA)</small>`;

$("#conclusion").innerHTML = `<h2>Conclusión</h2>
  <p><strong>Mejor opción en precio final del kit: ${mejor}</strong>, con un ahorro de ${mxn(Math.abs(ahorroCon))} con IVA.</p>
  <p>Ojo: Rp-6 es un <strong>primario</strong> (con pigmentos inhibidores y de sacrificio) y ProMax es un <strong>acabado</strong> (sin ellos). 
  El ahorro compara precios, no desempeño; para una protección completa ambos productos suelen ser complementarios.</p>`;

// Carga de imágenes (logos y cubetas)
document.querySelectorAll('input[type="file"]').forEach(inp => {
  inp.addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const box = document.getElementById(inp.dataset.target);
    box.querySelector("img")?.remove();
    const img = document.createElement("img");
    img.src = URL.createObjectURL(f);
    box.appendChild(img);
    box.classList.add("con-imagen");
  });
});

// Carga automática de las imágenes configuradas arriba
function mostrarImagen(id, src) {
  const box = document.getElementById(id);
  if (!box) return;
  const img = new Image();
  img.alt = id;
  img.onload = () => {
    box.querySelector("img")?.remove();
    box.appendChild(img);
    box.classList.add("con-imagen");
  };
  img.onerror = () => {}; // Si no existe el archivo, se queda el espacio para anexar
  img.src = src;
}
Object.entries(IMAGENES).forEach(([id, nombre]) => mostrarImagen(id, CARPETA_IMAGENES + nombre));
