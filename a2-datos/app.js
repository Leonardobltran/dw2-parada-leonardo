// Array principal obligatorio: 8 generadores con las propiedades requeridas.
const generadores = [
  { id: 1, nombre: 'Cursor', costoBase: 15, produccionPorSegundo: 0.1, cantidadComprada: 0, desbloqueado: true, icono: '◉', descripcion: 'Clics automáticos' },
  { id: 2, nombre: 'Abuela', costoBase: 100, produccionPorSegundo: 1, cantidadComprada: 0, desbloqueado: true, icono: '♥', descripcion: 'Hornea con cariño' },
  { id: 3, nombre: 'Horno', costoBase: 500, produccionPorSegundo: 5, cantidadComprada: 0, desbloqueado: false, icono: '▣', descripcion: 'Calor constante' },
  { id: 4, nombre: 'Granja', costoBase: 2500, produccionPorSegundo: 18, cantidadComprada: 0, desbloqueado: false, icono: '♧', descripcion: 'Ingrediente natural' },
  { id: 5, nombre: 'Fábrica', costoBase: 12000, produccionPorSegundo: 65, cantidadComprada: 0, desbloqueado: false, icono: '▦', descripcion: 'Producción industrial' },
  { id: 6, nombre: 'Mina', costoBase: 50000, produccionPorSegundo: 220, cantidadComprada: 0, desbloqueado: false, icono: '◆', descripcion: 'Chocolate profundo' },
  { id: 7, nombre: 'Laboratorio', costoBase: 250000, produccionPorSegundo: 900, cantidadComprada: 0, desbloqueado: false, icono: '⌬', descripcion: 'Recetas científicas' },
  { id: 8, nombre: 'Portal', costoBase: 1500000, produccionPorSegundo: 4200, cantidadComprada: 0, desbloqueado: false, icono: '◎', descripcion: 'Galletas interdimensionales' }
];

const CLAVE_PARTIDA = 'cookieFactoryPartida';
const COSTO_UNIDAD = 1.15;

const estadoInicial = {
  galletas: 0,
  clicsTotales: 0,
  generadores: generadores
};

function crearCopiaInicial() {
  return {
    galletas: 0,
    clicsTotales: 0,
    generadores: JSON.parse(JSON.stringify(generadores))
  };
}

// Requisito .filter(): obtiene los generadores ya comprados al menos una vez.
function obtenerGeneradoresComprados() {
  return partida.generadores.filter(generador => generador.cantidadComprada >= 1);
}

// Requisito .map(): crea el costo actualizado y el subtotal de producción.
function calcularDatosGeneradores() {
  return partida.generadores.map(generador => ({
    id: generador.id,
    nombre: generador.nombre,
    cantidad: generador.cantidadComprada,
    costoActual: calcularCostoActual(generador),
    produccionSubtotal: generador.cantidadComprada * generador.produccionPorSegundo
  }));
}

// Requisito .reduce(): suma la CPS de todos los generadores comprados.
function calcularProduccionTotal() {
  return partida.generadores.reduce(
    (total, generador) => total + (generador.cantidadComprada * generador.produccionPorSegundo),
    0
  );
}

function calcularCostoActual(generador) {
  return Math.ceil(generador.costoBase * Math.pow(COSTO_UNIDAD, generador.cantidadComprada));
}

function guardarPartida() {
  // JSON.stringify convierte el estado completo, incluido el array de 8 generadores.
  localStorage.setItem(CLAVE_PARTIDA, JSON.stringify(partida));
}

function leerPartida() {
  const datosGuardados = localStorage.getItem(CLAVE_PARTIDA);

  if (!datosGuardados) {
    return crearCopiaInicial();
  }

  try {
    // JSON.parse recupera el objeto y continúa la partida.
    const datos = JSON.parse(datosGuardados);

    if (!Number.isFinite(datos.galletas) || !Array.isArray(datos.generadores) || datos.generadores.length !== 8) {
      throw new Error('Estado de partida incompleto');
    }

    return datos;
  } catch (error) {
    console.error('No se pudo leer la partida guardada. Se iniciará una nueva.', error);
    return crearCopiaInicial();
  }
}

let partida = leerPartida();

const elementos = {
  galletasActuales: document.getElementById('galletasActuales'),
  produccionActual: document.getElementById('produccionActual'),
  clicsTotales: document.getElementById('clicsTotales'),
  generadoresTotales: document.getElementById('generadoresTotales'),
  listaGeneradores: document.getElementById('listaGeneradores'),
  btnGalleta: document.getElementById('btnGalleta'),
  btnGuardar: document.getElementById('btnGuardar'),
  btnReiniciar: document.getElementById('btnReiniciar')
};

function formatearNumero(numero) {
  if (numero < 1000) {
    return Number.isInteger(numero) ? String(numero) : numero.toFixed(1);
  }

  return new Intl.NumberFormat('es-BO', {
    notation: 'compact',
    maximumFractionDigits: 2
  }).format(numero);
}

function actualizarDesbloqueos() {
  partida.generadores.forEach(generador => {
    if (!generador.desbloqueado) {
      generador.desbloqueado = partida.galletas >= generador.costoBase * 0.45;
    }
  });
}

function renderizar() {
  actualizarDesbloqueos();

  const produccionTotal = calcularProduccionTotal();
  const generadoresComprados = partida.generadores.reduce(
    (total, generador) => total + generador.cantidadComprada,
    0
  );

  elementos.galletasActuales.textContent = formatearNumero(Math.floor(partida.galletas));
  elementos.produccionActual.textContent = `por segundo: ${formatearNumero(produccionTotal)} galletas`;
  elementos.clicsTotales.textContent = formatearNumero(partida.clicsTotales);
  elementos.generadoresTotales.textContent = String(generadoresComprados);

  elementos.listaGeneradores.replaceChildren();

  partida.generadores.forEach(generador => {
    const costoActual = calcularCostoActual(generador);
    const tarjeta = document.createElement('article');
    tarjeta.className = `generator-card${generador.desbloqueado ? '' : ' locked'}`;

    const icono = document.createElement('div');
    icono.className = 'generator-icon';
    icono.textContent = generador.desbloqueado ? generador.icono : '🔒';

    const informacion = document.createElement('div');
    informacion.className = 'generator-info';

    const nombre = document.createElement('strong');
    nombre.textContent = generador.desbloqueado ? generador.nombre : 'Bloqueado';

    const descripcion = document.createElement('span');
    descripcion.textContent = generador.desbloqueado
      ? `${generador.descripcion} · +${formatearNumero(generador.produccionPorSegundo)} CPS`
      : `Desbloquea al alcanzar ${formatearNumero(Math.floor(generador.costoBase * 0.45))} galletas`;

    informacion.append(nombre, descripcion);

    const compra = document.createElement('div');
    compra.className = 'generator-buy';

    const costo = document.createElement('span');
    costo.textContent = generador.desbloqueado ? `🍪 ${formatearNumero(costoActual)}` : '—';

    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = 'Comprar';
    boton.disabled = !generador.desbloqueado || partida.galletas < costoActual;
    boton.addEventListener('click', () => comprarGenerador(generador.id));

    const cantidad = document.createElement('b');
    cantidad.textContent = String(generador.cantidadComprada);
    cantidad.title = 'Cantidad comprada';

    compra.append(costo, boton);
    tarjeta.append(icono, informacion, compra, cantidad);
    elementos.listaGeneradores.appendChild(tarjeta);
  });
}

function comprarGenerador(id) {
  const generador = partida.generadores.find(item => item.id === id);
  if (!generador || !generador.desbloqueado) return;

  const costo = calcularCostoActual(generador);
  if (partida.galletas < costo) return;

  partida.galletas -= costo;
  generador.cantidadComprada += 1;
  guardarPartida();
  renderizar();
  imprimirResultadosConsola();
}

function crearTextoClic(cantidad) {
  const texto = document.createElement('span');
  texto.className = 'floating-text';
  texto.textContent = `+${cantidad}`;
  elementos.btnGalleta.appendChild(texto);
  setTimeout(() => texto.remove(), 700);
}

elementos.btnGalleta.addEventListener('click', event => {
  partida.galletas += 1;
  partida.clicsTotales += 1;
  crearTextoClic(1);

  elementos.btnGalleta.classList.remove('clicked');
  void elementos.btnGalleta.offsetWidth;
  elementos.btnGalleta.classList.add('clicked');

  renderizar();
});

elementos.btnGuardar.addEventListener('click', () => {
  guardarPartida();
  elementos.btnGuardar.textContent = 'Guardado';
  setTimeout(() => {
    elementos.btnGuardar.textContent = 'Guardar';
  }, 900);
  imprimirResultadosConsola();
});

elementos.btnReiniciar.addEventListener('click', () => {
  const confirmado = window.confirm('¿Quieres reiniciar todas las galletas y mejoras?');
  if (!confirmado) return;

  partida = crearCopiaInicial();
  localStorage.removeItem(CLAVE_PARTIDA);
  guardarPartida();
  renderizar();
  console.clear();
  imprimirResultadosConsola();
});

function imprimirResultadosConsola() {
  const generadoresComprados = obtenerGeneradoresComprados();
  const datosMapeados = calcularDatosGeneradores();
  const cps = calcularProduccionTotal();

  console.log('=== 1. ARRAY PRINCIPAL: 8 GENERADORES ===');
  console.table(partida.generadores);

  console.log('=== 2. FILTER: GENERADORES CON AL MENOS 1 UNIDAD ===');
  console.log(`Cantidad encontrada: ${generadoresComprados.length}`);
  console.table(generadoresComprados);

  console.log('=== 3. MAP: COSTOS ACTUALIZADOS Y PRODUCCIÓN SUBTOTAL ===');
  console.table(datosMapeados);

  console.log('=== 4. REDUCE: PRODUCCIÓN TOTAL POR SEGUNDO (CPS) ===');
  console.log(`CPS calculada: ${cps} galletas por segundo`);

  console.log('=== 5. LOCALSTORAGE: OBJETO RECUPERADO CON JSON.PARSE ===');
  const recuperado = JSON.parse(localStorage.getItem(CLAVE_PARTIDA));
  console.log('Objeto recuperado:', recuperado);
  console.log('Galletas:', partida.galletas);
  console.log('Clics totales:', partida.clicsTotales);
}

// Producción automática una vez por segundo.
setInterval(() => {
  const produccionTotal = calcularProduccionTotal();
  if (produccionTotal <= 0) return;

  partida.galletas += produccionTotal;
  renderizar();
}, 1000);

// Guardado periódico y al cerrar o cambiar de pestaña.
setInterval(guardarPartida, 5000);
window.addEventListener('beforeunload', guardarPartida);

renderizar();
guardarPartida();
imprimirResultadosConsola();
