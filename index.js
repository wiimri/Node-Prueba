const express = require("express");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());

let cafes = [
  { id: 1, nombre: "Latte" },
  { id: 2, nombre: "Capuccino" },
  { id: 3, nombre: "Espresso" }
];

app.get("/cafes", (req, res) => {
  return res.status(200).json(cafes);
});

app.delete("/cafes/:id", (req, res) => {
  const id = Number(req.params.id);
  const cafeIndex = cafes.findIndex(cafe => cafe.id === id);

  if (cafeIndex === -1) {
    return res.status(404).json({ message: "No se encontró el café" });
  }

  cafes.splice(cafeIndex, 1);
  return res.status(200).json(cafes);
});

app.post("/cafes", (req, res) => {
  const nuevoCafe = req.body;

  if (!nuevoCafe.id || !nuevoCafe.nombre) {
    return res.status(400).json({ message: "Debe incluir id y nombre" });
  }

  cafes.push(nuevoCafe);
  return res.status(201).json(nuevoCafe);
});

app.put("/cafes/:id", (req, res) => {
  const idParam = Number(req.params.id);
  const cafePayload = req.body;

  if (idParam !== cafePayload.id) {
    return res.status(400).json({ message: "ID no coincide" });
  }

  const index = cafes.findIndex(cafe => cafe.id === idParam);

  if (index === -1) {
    return res.status(404).json({ message: "No existe el café" });
  }

  cafes[index] = cafePayload;
  return res.status(200).json(cafePayload);
});

module.exports = app;

if (require.main === module) {
  app.listen(3000, () => console.log("Servidor iniciado en http://localhost:3000"));
}
