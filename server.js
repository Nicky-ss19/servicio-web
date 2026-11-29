const express = require('express')
const fs = require('fs')
const path = require('path')

const app = express()
const PUERTO = process.env.PORT || 3000

// Aquí se guardan los contactos. Uso un archivo JSON para que
// no se pierdan cuando apago el servidor.
const ARCHIVO = path.join(__dirname, 'contactos.json')

function leerContactos() {
  try {
    return JSON.parse(fs.readFileSync(ARCHIVO, 'utf8'))
  } catch (error) {
    return [] // si el archivo no existe todavía, empiezo con la agenda vacía
  }
}

function guardarContactos(contactos) {
  fs.writeFileSync(ARCHIVO, JSON.stringify(contactos, null, 2))
}

// Esto deja que páginas de otros servidores usen mi servicio (lo de CORS).
// Así mi agenda de la tarea 3 también se puede conectar aquí.
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.header('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204)
  }
  next()
})

// Acepto el contacto como JSON y también como texto plano,
// porque mi agenda de la tarea 3 lo manda como texto
app.use(express.json())
app.use(express.text())

// La página de prueba que está en la carpeta public
app.use(express.static(path.join(__dirname, 'public')))

// GET: devuelve la lista de todos los contactos
app.get('/agenda', (req, res) => {
  res.json(leerContactos())
})

// POST: guarda un contacto nuevo
app.post('/agenda', (req, res) => {
  let datos = req.body

  // Si llegó como texto, lo convierto a objeto
  if (typeof datos === 'string') {
    try {
      datos = JSON.parse(datos)
    } catch (error) {
      return res.status(400).json({ error: 'Lo que mandaste no es un JSON válido' })
    }
  }

  const nombre = String(datos.nombre || '').trim()
  const apellido = String(datos.apellido || '').trim()
  const telefono = String(datos.telefono || '').trim()

  if (!nombre || !apellido || !telefono) {
    return res.status(400).json({ error: 'Faltan datos: hay que mandar nombre, apellido y telefono' })
  }

  const nuevo = { nombre, apellido, telefono }
  const contactos = leerContactos()
  contactos.push(nuevo)
  guardarContactos(contactos)

  res.status(201).json(nuevo)
})

app.listen(PUERTO, () => {
  console.log('Servidor corriendo en http://localhost:' + PUERTO)
})
