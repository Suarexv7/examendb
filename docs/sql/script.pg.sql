-- Tabla: customers
CREATE TABLE customers (
    customer_id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    document_number VARCHAR(20) UNIQUE NOT NULL,
    address TEXT,
    phone VARCHAR(100),
    email VARCHAR(100)
);

ALTER TABLE customers 
ALTER COLUMN phone TYPE VARCHAR (100);


-- Tabla: invoices
CREATE TABLE invoices (
    invoice_id SERIAL PRIMARY KEY,
    customer_id INT NOT NULL,
    billing_period DATE NOT NULL,
    billed_amount NUMERIC(12,2) NOT NULL,
    CONSTRAINT fk_invoices_customer
        FOREIGN KEY (customer_id) 
        REFERENCES customers(customer_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);


-- Tabla: transactions
CREATE TABLE transactions (
    transaction_id SERIAL PRIMARY KEY,
    invoice_id INT NOT NULL,
    transaction_datetime TIMESTAMP NOT NULL,
    transaction_amount NUMERIC(12,2) NOT NULL,
    transaction_status VARCHAR(20) NOT NULL,
    transaction_type VARCHAR(50) NOT NULL,
    platform VARCHAR(50) NOT NULL,
    CONSTRAINT fk_transactions_invoice
        FOREIGN KEY (invoice_id)
        REFERENCES invoices(invoice_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- Tabla: payments
CREATE TABLE payments (
    payment_id SERIAL PRIMARY KEY,
    invoice_id INT NOT NULL,
    billed_amount NUMERIC(12,2) NOT NULL,
    paid_amount NUMERIC(12,2) NOT NULL,
    transaction_amount NUMERIC(12,2),
    CONSTRAINT fk_payments_invoice
        FOREIGN KEY (invoice_id)
        REFERENCES invoices(invoice_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- 1. Eliminar las foreign keys que dependen de invoice_id
ALTER TABLE transactions DROP CONSTRAINT fk_transactions_invoice;
ALTER TABLE payments DROP CONSTRAINT fk_payments_invoice;

-- 2. Cambiar el tipo de dato en todas las tablas relacionadas
ALTER TABLE invoices
ALTER COLUMN invoice_id TYPE VARCHAR(100);

ALTER TABLE transactions
ALTER COLUMN invoice_id TYPE VARCHAR(100);

ALTER TABLE payments
ALTER COLUMN invoice_id TYPE VARCHAR(100);

-- 3. Volver a crear las foreign keys
ALTER TABLE transactions
ADD CONSTRAINT fk_transactions_invoice
FOREIGN KEY (invoice_id) REFERENCES invoices(invoice_id)
ON UPDATE CASCADE
ON DELETE CASCADE;

ALTER TABLE payments
ADD CONSTRAINT fk_payments_invoice
FOREIGN KEY (invoice_id) REFERENCES invoices(invoice_id)
ON UPDATE CASCADE
ON DELETE CASCADE;