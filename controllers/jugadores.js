const { getPlayers, addPlayer } = require('../db/consultas')

const obtenerJugadores = async (req, res) => {
    try {
        const { teamID } = req.params
        const jugadores = await getPlayers(teamID)
        res.status(200).json(jugadores)
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener jugadores' })
    }
}

const registrarJugador = async (req, res) => {
    try {
        const { teamID } = req.params
        const jugador = req.body
        await addPlayer({ jugador, teamID })
        res.status(201).json({ message: 'Jugador agregado con éxito' })
    } catch (err) {
        res.status(500).json({ error: 'Error al agregar jugador' })
    }
}

module.exports = { obtenerJugadores, registrarJugador }
