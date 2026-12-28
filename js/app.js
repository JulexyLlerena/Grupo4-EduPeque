const boton = document.querySelector('#ver');
const estado = document.querySelector('#estado');
const tarjetas = document.querySelector('#tarjetas');

function crearTarjeta(persona) {
  const tarjeta = document.createElement('article');
  const nombre = document.createElement('h3');
  const correo = document.createElement('p');
  const ciudad = document.createElement('p');
  nombre.textContent = persona.name;
  correo.textContent = persona.email;
  ciudad.textContent = `Ciudad: ${persona.address.city}`;
  tarjeta.append(nombre, correo, ciudad);
  return tarjeta;
}

async function cargarTalleres() {
  boton.disabled = true;
  tarjetas.textContent = '';
  estado.textContent = 'Cargando talleres...';
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const datos = await response.json();
    tarjetas.append(...datos.map(crearTarjeta));
    estado.textContent = 'Datos cargados.';
  } catch (error) {
    estado.textContent = 'No se pudieron cargar los talleres. Revise su conexión e intente de nuevo.';
  } finally {
    boton.disabled = false;
  }
}

boton.addEventListener('click', cargarTalleres);

const formulario = document.querySelector('#registroForm');
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  formulario.querySelector('.aviso').textContent = 'Datos válidos. Es una demostración: no se envían ni se guardan.';
});

const botonTema = document.querySelector('#tema');
const prefiereOscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;

function aplicarTema(oscuro) {
  document.documentElement.dataset.theme = oscuro ? 'dark' : 'light';
  botonTema.textContent = oscuro ? 'Activar modo claro' : 'Activar modo oscuro';
}

aplicarTema(prefiereOscuro);
botonTema.addEventListener('click', () => {
  aplicarTema(document.documentElement.dataset.theme !== 'dark');
});
