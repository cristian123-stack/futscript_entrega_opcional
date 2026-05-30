const request = require('supertest')
const jwt = require('jsonwebtoken')
const { secretKey } = require('./utils')

// Mock de pg para no necesitar base de datos real
jest.mock('./db/consultas', () => ({
    getTeams: jest.fn().mockResolvedValue([
        { id: 1, name: 'Real Madrid' },
        { id: 2, name: 'Barcelona' }
    ]),
    addTeam: jest.fn().mockResolvedValue({}),
    getPlayers: jest.fn().mockResolvedValue([
        { name: 'Karim Benzema', posicion: 'delantero' }
    ]),
    addPlayer: jest.fn().mockResolvedValue({})
}))

const { app, server } = require('./index')

afterAll(() => {
    server.close()
})

// Test 1: GET /equipos retorna Array y status 200
test('GET /equipos retorna un Array con status 200', async () => {
    const res = await request(app).get('/equipos')
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
})

// Test 2: POST /login con credenciales correctas retorna Object
test('POST /login con credenciales correctas retorna un Object', async () => {
    const res = await request(app)
        .post('/login')
        .send({ username: 'admin', password: '1234' })
    expect(typeof res.body).toBe('object')
    expect(res.body).toHaveProperty('token')
})

// Test 3: POST /login con credenciales incorrectas retorna status 400
test('POST /login con credenciales incorrectas retorna status 400', async () => {
    const res = await request(app)
        .post('/login')
        .send({ username: 'wrong', password: 'wrong' })
    expect(res.status).toBe(400)
})

// Test 4: POST /equipos/:teamID/jugadores con token válido retorna status 201
test('POST /equipos/:teamID/jugadores con token válido retorna status 201', async () => {
    const token = jwt.sign({ username: 'admin' }, secretKey, { expiresIn: '1h' })
    const res = await request(app)
        .post('/equipos/1/jugadores')
        .set('authorization', token)
        .send({ name: 'Lionel Messi', position: 1 })
    expect(res.status).toBe(201)
})
