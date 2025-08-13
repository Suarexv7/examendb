-- 1. Total pagado por cada cliente

SELECT 
    c.full_name, 
    SUM(t.transaction_amount) AS total_pagado
FROM 
    transactions t
JOIN 
    invoices i ON t.invoice_id = i.invoice_id
JOIN 
    customers c ON i.customer_id = c.customer_id
WHERE 
    t.transaction_status = 'Completada'
GROUP BY 
    c.full_name
ORDER BY 
    total_pagado DESC;

-- 2. Facturas pendientes con información de cliente y transacción asociada

SELECT 
    c.full_name, 
    i.invoice_id, 
    i.billing_period, 
    t.transaction_status, 
    t.transaction_amount
FROM 
    transactions t
JOIN 
    invoices i ON t.invoice_id = i.invoice_id
JOIN 
    customers c ON i.customer_id = c.customer_id
WHERE 
    t.transaction_status != 'Completada'
ORDER BY 
    i.invoice_id;

-- 3. Listado de transacciones por plataforma

SELECT 
    t.platform, 
    c.full_name, 
    i.invoice_id, 
    t.transaction_datetime, 
    t.transaction_amount
FROM 
    transactions t
JOIN 
    invoices i ON t.invoice_id = i.invoice_id
JOIN 
    customers c ON i.customer_id = c.customer_id
WHERE 
    t.platform = 'Nequi'  -- o 'Daviplata'
ORDER BY 
    t.transaction_datetime DESC;
