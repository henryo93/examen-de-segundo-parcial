## URLS BACKEND

http://localhost:5000/promedio-valor-category
http://localhost:5000/cantidad-productos-marca

## URLS FRONTEND

http://localhost:3000/promedioCategoriaProducto
http://localhost:3000/cantidadMarcaProducto

## SENTENCIAS UTILIZADAS

Calcular el valor promedio de productos por cada categoryCode
SELECT categoryCode, AVG(value) AS promedio_valor
FROM producto
GROUP BY categoryCode;

Contar productos disponibles por marca
SELECT brandCode, COUNT(\*) AS cantidad
FROM producto
GROUP BY brandCode;
