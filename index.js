const express = require('express')
const jwt = require('jsonwebtoken')
const app = express()

app.use(express.json())

const { secretKey } = require('./utils')
const { obtenerJugadores, registrarJugador } = require('./controllers/jugadores')
const { obtenerEquipos, agregarEquipo } = require('./controllers/equipos')
const { verifyToken } = require('./middleware/auth')

// POST /login
app.post('/login', (req, res) => {
    const { username, password } = req.body
    if (username === 'admin' && password === '1234') {
        const token = jwt.sign({ username }, secretKey, { expiresIn: '1h' })
        return res.status(200).json({ token })
    }
    return res.status(400).json({ error: 'Credenciales incorrectas' })
})

// GET
app.get('/equipos', obtenerEquipos)
app.get('/equipos/:teamID/jugadores', obtenerJugadores)

// POST con middleware de autenticación
app.post('/equipos', verifyToken, agregarEquipo)
app.post('/equipos/:teamID/jugadores', verifyToken, registrarJugador)

const server = app.listen(3000, () => console.log('SERVER ON'))

module.exports = { app, server }
