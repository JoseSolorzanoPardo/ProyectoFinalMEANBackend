const mongoose = require('mongoose');

const ProductoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true
  },
  descripcion: {
    type: String,
    trim: true
  },
  precio: {
    type: Number,
    required: true,
    min: 0
  },
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  categoria: {
    type: String,
    enum: ['tecnologia', 'ropa', 'hogar', 'otros'],
    default: 'otros'
  },
  creadoEn: {
    type: Date,
    default: Date.now
  },
  actualizadoEn: {
    type: Date,
    default: Date.now
  }
});

// Middleware para actualizar fecha de actualización
ProductoSchema.pre('save', function (next) {
  this.actualizadoEn = Date.now();
  next();
});

module.exports = mongoose.model('Producto', ProductoSchema);
