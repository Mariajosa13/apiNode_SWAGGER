CREATE DATABASE supermercado;
USE supermercado;

 CREATE TABLE proveedores(
    id_proveedor INT AUTO_INCREMENT,
    nombre VARCHAR(200),
    email VARCHAR(100),
    telefono VARCHAR(50),
    direccion VARCHAR(200),
    PRIMARY KEY(id_proveedor)
)Engine = InnoDB;


INSERT INTO proveedores (nombre, email, telefono, direccion) VALUES
('Santiago Diaz', 'santiago.diaz@example.com', '61481121220', 'Calle Falsa 123'),
('Valentina Gomez', 'valentina.gomez@example.com', '61481121222', 'Calle Verdadera 456'),
('Wilber De Jesus', 'wilber.dejesus@example.com', '61481121221', 'Avenida Siempre Viva 742'),
('Camila Rodriguez', 'camila.rodriguez@example.com', '61481121223', 'Calle Imaginaria 789'),
('Ximena Diaz', 'ximena.diaz@example.com', '3106543210', 'Calle Real 101'),
('Mateo Martinez', 'mateo.martinez@example.com', '61481121224', 'Calle Inventada 123')