const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  { id: 1, firstName: "Juan", lastName: "Pérez", age: 20 },
  { id: 2, firstName: "María", lastName: "López", age: 22 },
  { id: 3, firstName: "Carlos", lastName: "Gómez", age: 19 }
];

app.get("/students", (req, res) => {
  res.status(200).json(students);
});

app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  student ? res.status(200).json(student) : res.status(404).json({ message: "Estudiante no encontrado" });
});

app.post("/students", (req, res) => {
  const newStudent = { id: students.length + 1, ...req.body };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.put("/students/:id", (req, res) => {
  const index = students.findIndex(s => s.id === parseInt(req.params.id));
  if (index !== -1) {
    students[index] = { id: parseInt(req.params.id), ...req.body };
    res.status(200).json(students[index]);
  } else {
    res.status(404).json({ message: "Estudiante no encontrado" });
  }
});

app.delete("/students/:id", (req, res) => {
  const index = students.findIndex(s => s.id === parseInt(req.params.id));
  if (index !== -1) {
    const deleted = students.splice(index, 1);
    res.status(200).json(deleted);
  } else {
    res.status(404).json({ message: "Estudiante no encontrado" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});