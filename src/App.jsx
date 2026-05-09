// src/App.jsx
import { useState } from 'react'
import './App.css'

// ── DATOS ──────────────────────────────────────────

const juegos = [
  {
    id: 1,
    titulo: 'Elden Ring: Nightreign',
    categoria: 'NOVEDAD',
    imagen:'El.jpg',
    nota: 9.8,
    descripcion: 'FromSoftware lanza la mayor expansión de su universo. Nuevo continente, 60+ horas de contenido y modo cooperativo para 4 jugadores.',
    genero: 'Action RPG',
    color: '#00f5ff',
  },
  {
    id: 2,
    titulo: 'Hollow Knight: Silksong',
    categoria: 'RESEÑA',
    imagen: '/silksong.avif',
    nota: 9.5,
    descripcion: 'La espera de 7 años valió la pena. Team Cherry entrega una obra maestra del género metroidvania con una protagonista increíble.',
    genero: 'Metroidvania',
    color: '#ff00aa',
  },
  {
    id: 3,
    titulo: 'Hades III',
    categoria: 'INDIE',
    imagen: '/Hades iii.avif',
    nota: 8.9,
    descripcion: 'Supergiant Games sorprende con una demo disponible desde ya. Sistema roguelite completamente rediseñado.',
    genero: 'Roguelite',
    color: '#00ff88',
  },
  {
    id: 4,
    titulo: 'GTA VI — PC Edition',
    categoria: 'NOTICIA',
    imagen: '/Gta v.jpg',
    nota: null,
    descripcion: 'Rockstar confirma lanzamiento para septiembre 2026. Requisitos mínimos: RTX 3060 y 16 GB de RAM.',
    genero: 'Open World',
    color: '#ffb700',
  },
  {
    id: 5,
    titulo: 'Tekken 9',
    categoria: 'RESEÑA',
    imagen: '/hq720.jpg',
    nota: 8.2,
    descripcion: 'El mejor Tekken en años. Motor de físicas nuevo, 52 luchadores y modo historia cinematográfico espectacular.',
    genero: 'Pelea',
    color: '#ff2255',
  },
  {
    id: 6,
    titulo: 'Monster Hunter Wilds T3',
    categoria: 'UPDATE',
    imagen: '/Hunter.jpg',
    nota: 8.7,
    descripcion: 'Temporada 3 añade 5 criaturas acuáticas nuevas, 3 mapas submarinos y mecánicas de buceo al combate.',
    genero: 'Action',
    color: '#00f5ff',
  },
]

const top10 = [
  { pos: 1,  nombre: 'Elden Ring: Nightreign',      nota: 9.8 },
  { pos: 2,  nombre: 'Zelda: Echoes of the Past',   nota: 9.6 },
  { pos: 3,  nombre: 'Hollow Knight: Silksong',     nota: 9.5 },
  { pos: 4,  nombre: 'Final Fantasy XVII',           nota: 9.3 },
  { pos: 5,  nombre: 'Cyberpunk 2.0',               nota: 9.1 },
  { pos: 6,  nombre: 'Hades III',                   nota: 8.9 },
  { pos: 7,  nombre: 'Monster Hunter Wilds T3',     nota: 8.7 },
  { pos: 8,  nombre: 'Starfield: Shattered Space',  nota: 8.4 },
  { pos: 9,  nombre: 'Tekken 9',                    nota: 8.2 },
  { pos: 10, nombre: 'Forza Horizon 7',             nota: 7.9 },
]

const noticias = [
  { id: 1, texto: 'Steam Deck 2 anunciado con pantalla OLED de 8"', tiempo: 'Hace 2h' },
  { id: 2, texto: 'Nintendo Switch 2 supera 10M de unidades vendidas', tiempo: 'Hace 5h' },
  { id: 3, texto: 'PlayStation 6: 32 GB GDDR7 y raytracing nativo', tiempo: 'Hace 8h' },
  { id: 4, texto: "Capcom registra marca 'Dragon's Dogma 3'", tiempo: 'Hace 10h' },
]

// ── COMPONENTES ────────────────────────────────────

function TarjetaJuego({ juego, alHacerClick }) {
  return (
    <div className="tarjeta" onClick={() => alHacerClick(juego)}>

      
     <img src={juego.imagen} alt={juego.titulo} className="tarjeta-imagen" />

      <div className="tarjeta-cuerpo">
        <span className="etiqueta" style={{ background: juego.color, color: '#05050f' }}>
          {juego.categoria}
        </span>
        <h3 className="tarjeta-titulo">{juego.titulo}</h3>
        <p className="tarjeta-texto">{juego.descripcion}</p>
        <div className="tarjeta-pie">
          <span className="genero">{juego.genero}</span>
          {juego.nota && (
            <span className="nota" style={{ color: juego.nota >= 9 ? '#00ff88' : juego.nota >= 8 ? '#ffb700' : '#ff2255' }}>
              {juego.nota}
            </span>
          )}
        </div>
      </div>

    </div>
  )
}

// Item del top 10
function ItemTop({ item }) {
  const colorPos = item.pos === 1 ? '#ffb700' : item.pos === 2 ? '#aaaaaa' : item.pos === 3 ? '#cd7f32' : '#44445a'
  const colorNota = item.nota >= 9 ? '#00ff88' : item.nota >= 8 ? '#ffb700' : '#ff2255'

  return (
    <div className="top-item">
      <span className="top-pos" style={{ color: colorPos }}>#{item.pos}</span>
      <span className="top-nombre">{item.nombre}</span>
      <span className="top-nota" style={{ color: colorNota }}>{item.nota}</span>
    </div>
  )
}

// Modal (ventana emergente al hacer click)
function Modal({ juego, alCerrar }) {
  if (!juego) return null

  return (
    <div className="modal-fondo" onClick={alCerrar}>
      <div className="modal-caja" onClick={e => e.stopPropagation()}>
        <button className="modal-cerrar" onClick={alCerrar}>✕</button>

        <div className="modal-encabezado" style={{ borderTop: `4px solid ${juego.color}` }}>
          <span className="etiqueta" style={{ background: juego.color, color: '#05050f' }}>
            {juego.categoria}
          </span>
          <h2 className="modal-titulo">{juego.titulo}</h2>
          <p className="modal-genero">{juego.genero}</p>
        </div>

        <div className="modal-cuerpo">
          <p className="modal-descripcion">{juego.descripcion}</p>
          {juego.nota && (
            <div className="modal-nota">
              <span className="modal-nota-numero" style={{ color: juego.nota >= 9 ? '#00ff88' : juego.nota >= 8 ? '#ffb700' : '#ff2255' }}>
                {juego.nota}
              </span>
              <span className="modal-nota-label">/ 10</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── APP PRINCIPAL ──────────────────────────────────

export default function App() {
  // Estado: qué juego está seleccionado en el modal
  const [juegoSeleccionado, setJuegoSeleccionado] = useState(null)

  return (
    <div className="app">

      {/* CABECERA */}
      <header className="cabecera">
        <div className="cabecera-interior">
          <div className="logo">
            PIXEL PRESS
            <span>NOTICIAS DE VIDEOJUEGOS</span>
          </div>
          <nav className="nav">
            <a href="#">Inicio</a>
            <a href="#">Noticias</a>
            <a href="#">Reseñas</a>
            <a href="#">Top 10</a>
          </nav>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="contenido">

        {/* SECCIÓN: Tarjetas de juegos */}
        <section>
          <h2 className="seccion-titulo">🕹️ ÚLTIMAS NOTICIAS</h2>
          <div className="grilla">
            {juegos.map(juego => (
              <TarjetaJuego
                key={juego.id}
                juego={juego}
                alHacerClick={setJuegoSeleccionado}
              />
            ))}
          </div>
        </section>

        {/* COLUMNAS: Top 10 + Noticias rápidas */}
        <div className="dos-columnas">

          {/* TOP 10 */}
          <section className="caja">
            <h2 className="seccion-titulo">🏆 TOP 10 DE LA SEMANA</h2>
            <div className="lista-top">
              {top10.map(item => (
                <ItemTop key={item.pos} item={item} />
              ))}
            </div>
          </section>

          {/* NOTICIAS RÁPIDAS */}
          <section className="caja">
            <h2 className="seccion-titulo">⚡ FLASH NOTICIAS</h2>
            <div className="lista-noticias">
              {noticias.map(n => (
                <div key={n.id} className="noticia-item">
                  <p className="noticia-texto">{n.texto}</p>
                  <span className="noticia-tiempo">{n.tiempo}</span>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* PIE DE PÁGINA */}
      <footer className="pie">
        <p>© 2026 PIXEL PRESS · Jhoam Jose Funez Diaz❤️</p>
      </footer>

      {/* MODAL (aparece al hacer click en una tarjeta) */}
      <Modal juego={juegoSeleccionado} alCerrar={() => setJuegoSeleccionado(null)} />

    </div>
  )
}