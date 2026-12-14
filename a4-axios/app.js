const API_URL = 'https://jsonplaceholder.typicode.com/users';

const estado = document.getElementById('estado');
const contenedorUsuarios = document.getElementById('contenedorUsuarios');
const btnRecargar = document.getElementById('btnRecargar');
const btnSimularError = document.getElementById('btnSimularError');

function renderizarUsuarios(usuarios) {
  contenedorUsuarios.replaceChildren();

  usuarios.forEach((usuario) => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'card';
    tarjeta.innerHTML = `
      <h2>${usuario.name}</h2>
      <p><span>Email:</span> ${usuario.email}</p>
      <p><span>Ciudad:</span> ${usuario.address.city}</p>
    `;
    contenedorUsuarios.appendChild(tarjeta);
  });
}

async function obtenerUsuarios(url = API_URL) {
  contenedorUsuarios.replaceChildren();
  estado.textContent = 'Cargando...';
  estado.className = 'estado cargando';

  try {
    const respuesta = await axios.get(url);
    estado.textContent = '';
    estado.className = 'estado';
    renderizarUsuarios(respuesta.data);
  } catch (error) {
    estado.textContent = `Error al obtener los usuarios: ${error.message}`;
    estado.className = 'estado error';
  }
}

btnRecargar.addEventListener('click', () => obtenerUsuarios(API_URL));
btnSimularError.addEventListener('click', () =>
  obtenerUsuarios('https://jsonplaceholder.typicode.com/endpoint-invalido')
);

obtenerUsuarios();