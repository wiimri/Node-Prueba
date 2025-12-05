const request = require("supertest");
const app = require("../index");

describe("Pruebas API Cafetería Nanacao", () => {

  it("GET /cafes debe devolver status 200 y un arreglo con al menos un objeto", async () => {
    const response = await request(app).get("/cafes");

    expect(response.statusCode).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0]).toBeInstanceOf(Object);
  });

  it("DELETE /cafes/:id retorna 404 si el café no existe", async () => {
    const response = await request(app).delete("/cafes/999");

    expect(response.statusCode).toBe(404);
  });

  it("POST /cafes debe agregar un nuevo café y responder con status 201", async () => {
    const nuevoCafe = {
      id: Date.now(),
      nombre: "Café de prueba"
    };

    const response = await request(app)
      .post("/cafes")
      .send(nuevoCafe);

    expect(response.statusCode).toBe(201);
    expect(response.body).toMatchObject(nuevoCafe);
  });

  it("PUT /cafes/:id retorna 400 si el id del parámetro es distinto al id del body", async () => {
    const cafePayload = {
      id: 10,
      nombre: "Café Actualizado"
    };

    const response = await request(app)
      .put("/cafes/99")
      .send(cafePayload);

    expect(response.statusCode).toBe(400);
  });
});
