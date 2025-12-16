const express = require("express");
const sequelize = require("./conexion/database");
const Producto = require("./Modelos/Producto");
const cors = require("cors");

const app = express();
app.use(cors());

app.use(express.json());

// Valor promedio de productos por cada categoryCode
app.get("/promedio-valor-category", async (req, resp) => {
  try {
    const resultado = await Producto.findAll({
      attributes: [
        "categoryCode",
        [
          sequelize.fn("AVG", sequelize.cast(sequelize.col("value"), "FLOAT")),
          "promedio_valor",
        ],
      ],
      group: ["categoryCode"],
    });

    if (resultado.length > 0) {
      resp
        .status(200)
        .json({ mensaje: "registros encontrados", data: resultado });
    } else {
      resp
        .status(400)
        .json({ mensaje: "registros no encontrados", data: resultado });
    }
  } catch (error) {
    resp.status(500).json({ Mensaje: "Ocurrio un errr" + error });
  }
});

//  Productos disponibles por marca 
app.get("/cantidad-productos-marca", async (req, resp) => {
  try {
    const resultado = await Producto.findAll({
      attributes: [
        "brandCode",
        [sequelize.fn("COUNT", sequelize.col("*")), "cantidad"],
      ],
      group: ["brandCode"],
    });

    if (resultado.length > 0) {
      resp
        .status(200)
        .json({ mensaje: "registros encontrados", data: resultado });
    } else {
      resp
        .status(400)
        .json({ mensaje: "registros no encontrados", data: resultado });
    }
  } catch (error) {
    resp.status(500).json({ Mensaje: "Ocurrio un errr" + error });
  }
});

app.listen(5000, () => {
  console.log("aplicacion ejecutando en puerto 5000");
});
