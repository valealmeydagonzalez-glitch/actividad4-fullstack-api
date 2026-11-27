const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    precio: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    descripcion: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Producto', productoSchema);