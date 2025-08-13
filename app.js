import express from 'express';
import cors from 'cors';
import route_pg from './routes/routes_pg.route.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/v1/pg/', route_pg)


app.listen('3000', () => {
    console.log('✅ Aplicacion corriendo correctamente en el puerto 3000');
})