const express = require("express");
const app = express();
const { connectDB, sequelize } = require("./config/sequelizeConfig"); 
const swaggerSetup = require('./swagger'); // Ajusta ruta si usas otro nombre


app.use(express.json());
const proveedorRoutes = require("./routes/proveedorRoutes"); 
app.use("/proveedores", proveedorRoutes);



sequelize.sync()
  .then(() => {    
    connectDB().then(() => {
      app.listen(3000, () => {
        console.log("Servidor corriendo en http://localhost:3000");
        console.log("Swagger docs en http://localhost:3000/api-docs");

      });
    });
  })
  .catch(error => {
    console.error("Error al sincronizar modelos o conectar la base de datos:", error);
    process.exit(1); 
  });

