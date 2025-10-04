
db.usuarios.insertMany([
  {
    nombre: "Administrador",
    email: "admin@ucompensar.edu.co",
    password: "$2b$10$1z3WU5TpdPMM/VADEgCOsOlHIITji8HHX43AtjDsws61EblvPMCQ.", // admin123
    rol: "admin",
    activo: true,
    creadoEn: new Date()
  },
  {
    nombre: "Editor",
    email: "editor@ucompensar.edu.co",
    password: "$2b$10$VXOxTg0mzsfsq9Y8lvjNWusyr0ZQPfrDhqLjWEGM2f2c085p6WA7u", // editor123
    rol: "editor",
    activo: true,
    creadoEn: new Date()
  },
  {
    nombre: "Usuario",
    email: "user@ucompensar.edu.co",
    password: "$2b$10$t1d5xhNFQqDbhN/c4SmJ9uPJGqtpzi5YiQ6fgt6xwpGuSkNIhveXy", // user123
    rol: "user",
    activo: true,
    creadoEn: new Date()
  }
]);

db.productos.insertMany([
  {
    nombre: "Laptop Lenovo ThinkPad",
    descripcion: "Laptop empresarial con procesador Intel i7 y 16GB RAM",
    precio: 4500000,
    stock: 12,
    categoria: "tecnologia",
    creadoEn: new Date(),
    actualizadoEn: new Date()
  },
  {
    nombre: "Camiseta Polo",
    descripcion: "Camiseta de algodón talla M color azul",
    precio: 60000,
    stock: 50,
    categoria: "ropa",
    creadoEn: new Date(),
    actualizadoEn: new Date()
  },
  {
    nombre: "Sofá 3 puestos",
    descripcion: "Sofá de cuero color negro",
    precio: 1200000,
    stock: 5,
    categoria: "hogar",
    creadoEn: new Date(),
    actualizadoEn: new Date()
  },
  {
    nombre: "Audífonos Bluetooth",
    descripcion: "Auriculares inalámbricos con cancelación de ruido",
    precio: 250000,
    stock: 30,
    categoria: "tecnologia",
    creadoEn: new Date(),
    actualizadoEn: new Date()
  },
  {
    nombre: "Libro: Clean Code",
    descripcion: "Guía de buenas prácticas para escribir código limpio",
    precio: 180000,
    stock: 20,
    categoria: "otros",
    creadoEn: new Date(),
    actualizadoEn: new Date()
  }
]);



/*
{
  "nombre": "Juan Pérez",
  "email": "juan.perez@ucompensar.edu.co",
  "password": "juan123",
  "rol": "editor",
  "activo": true
}*/