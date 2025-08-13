-- Operaciones CRUD

Crear (INSERT)
INSERT INTO clientes (nombre, documento, direccion, telefono, email)
VALUES ('Juan Pérez', '1234567890', 'Calle 123', '1234567890', 'juan@example.com');

Leer (SELECT)
SELECT * FROM clientes;

Actualizar (UPDATE)
UPDATE clientes
SET nombre = 'Juan Carlos Pérez', telefono = '0987654321'
WHERE id = 1;

Eliminar (DELETE)
DELETE FROM clientes
WHERE id = 1;

-- Crear cliente
CREATE OR REPLACE FUNCTION crear_cliente(
    p_nombre VARCHAR(100),
    p_documento VARCHAR(20),
    p_direccion TEXT,
    p_telefono VARCHAR(100),
    p_email VARCHAR(100)
)
RETURNS INTEGER AS $$
DECLARE
    v_id INTEGER;
BEGIN
    INSERT INTO clientes (nombre, documento, direccion, telefono, email)
    VALUES (p_nombre, p_documento, p_direccion, p_telefono, p_email)
    RETURNING id INTO v_id;
    RETURN v_id;
END;
$$ LANGUAGE plpgsql;

-- Leer clientes
CREATE OR REPLACE FUNCTION leer_clientes()
RETURNS SETOF clientes AS $$
BEGIN
    RETURN QUERY SELECT * FROM clientes;
END;
$$ LANGUAGE plpgsql;

-- Actualizar cliente
CREATE OR REPLACE FUNCTION actualizar_cliente(
    p_id INTEGER,
    p_nombre VARCHAR(100),
    p_documento VARCHAR(20),
    p_direccion TEXT,
    p_telefono VARCHAR(100),
    p_email VARCHAR(100)
)
RETURNS VOID AS $$
BEGIN
    UPDATE clientes
    SET nombre = p_nombre, documento = p_documento, direccion = p_direccion, telefono = p_telefono, email = p_email
    WHERE id = p_id;
END;
$$ LANGUAGE plpgsql;

-- Eliminar cliente
CREATE OR REPLACE FUNCTION eliminar_cliente(
    p_id INTEGER
)
RETURNS VOID AS $$
BEGIN
    DELETE FROM clientes
    WHERE id = p_id;
END;
$$ LANGUAGE plpgsql;

-- Crear cliente
SELECT crear_cliente('Juan Pérez', '1234567890', 'Calle 123', '1234567890', 'juan@example.com');

-- Leer clientes
SELECT * FROM leer_clientes();

-- Actualizar cliente
SELECT actualizar_cliente(1, 'Juan Carlos Pérez', '1234567890', 'Calle 123', '0987654321', 'juan@example.com');

-- Eliminar cliente
SELECT eliminar_cliente(1);