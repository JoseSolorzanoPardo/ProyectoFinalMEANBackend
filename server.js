require('dotenv').config();

const express = require('express'); 
const cors = require('cors');   
const app = express();
const connectDB = require('./config/db');

// Conectar a la BD
connectDB();

// Middlewares globales
app.use(cors());  
app.use(express.json());

// Rutas existentes
app.use('/api/auth', require('./Routes/auth.routes'));

// 🔹 Nuevas rutas
app.use('/api/usuarios', require('./Routes/usuario.routes'));
app.use('/api/productos', require('./Routes/producto.routes'));

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
