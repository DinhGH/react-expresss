// server/index.js
const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");
const app = express();
const PORT = 5000;

app.use(cors());
const prisma = new PrismaClient();
app.use(express.json());

// GET - lấy danh sách sinh viên
app.get("/students", async (req, res) => {
  try {
    const students = await prisma.student.findMany(); // lấy tất cả sinh viên
    res.status(200).json(students);
  } catch (err) {
    console.error("Lỗi khi lấy danh sách sinh viên:", err);
    res.status(500).json({ error: "Lỗi server" });
  }
});

// POST - thêm sinh viên
app.post("/students", async (req, res) => {
  try {
    const { ten, diem } = req.body;
    const newStudent = await prisma.student.create({
      data: {
        ten,
        diem: parseFloat(diem),
      },
    });
    res.status(201).json(newStudent);
  } catch (err) {
    console.error(err);
    res.status(500).json({ errloi: "loi" });
  }
});

// PUT - chỉnh sửa sinh viên
app.put("/students/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { ten, diem } = req.body;

    const updatedStudent = await prisma.student.update({
      where: { id },
      data: {
        ten,
        diem: parseFloat(diem),
      },
    });

    res.status(200).json(updatedStudent); //ko can tra ve json, nhung client co the bi treo
  } catch (err) {
    res.status(404).json({ er: "Không thể cập nhật sinh viên." });
  }
});

// DELETE - xoá sinh viên theo ID
app.delete("/students/:id", async (req, res) => {
  const id = parseInt(req.params.id); //req.params = {id:1}
  try {
    const student = await prisma.student.findUnique({ where: { id } });
    if (!student) {
      return res.status(404).json({ er: "Ko tim thay sinh vien" });
    }
    await prisma.student.delete({ where: { id } });
    res.status(204).end();
  } catch (err) {
    console.log("Loi " + err);
    res.status(500).json({ err: "Loi server" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
