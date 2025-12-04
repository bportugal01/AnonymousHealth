const express = require("express");
const cors = require("cors");
const db = require("./firebase");
const treinarModelo = require("./train");
const anonymize = require("./anonymize"); // <-- ADICIONADO

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// =========================
// 🔥 API usada pelo FRONT
// =========================

// GET crud básico para tabela
app.get("/api/data", async (req, res) => {
  try {
    const snapshot = await db.collection("patients").get();
    const list = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    res.json(list);
  } catch (err) {
    console.error("Erro /api/data:", err);
    res.status(500).json({ error: "Erro ao carregar dados" });
  }
});

// GET versões anonimizadas (SEM ASTERISCOS)
app.get("/api/data/anonymized", async (req, res) => {
  try {
    const snapshot = await db.collection("patients").get();

    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    // aplica anonimização REAL
    const anon = anonymize(data, "dp"); // dp, generalization ou k-anonymity

    res.json(anon);

  } catch (err) {
    console.error("Erro /api/data/anonymized:", err);
    res.status(500).json({ error: "Erro ao anonimizar" });
  }
});

// POST /api/anonymize — teste individual
app.post("/api/anonymize", (req, res) => {
  const { nome } = req.body;
  res.json({
    original: nome,
    anonimizado: "*".repeat(nome.length)
  });
});

// POST /api/train — treinar modelo
app.post("/api/train", async (req, res) => {
  try {
    const { technique } = req.body;

    const snapshot = await db.collection("patients").get();
    const dataset = snapshot.docs.map(doc => doc.data());

    if (!Array.isArray(dataset) || dataset.length === 0) {
      return res.status(400).json({ error: "Dataset vazio!" });
    }

    const resultado = treinarModelo(technique, dataset);

    res.json({
      technique,
      datasetSize: dataset.length,
      ...resultado
    });
  } catch (err) {
    console.error("Erro /api/train:", err);
    res.status(500).json({ error: "Erro ao treinar modelo" });
  }
});

// =========================
// 🔥 CRUD FIRESTORE REAL
// =========================

// POST /patients — criar paciente no Firestore
app.post("/patients", async (req, res) => {
  try {
    const { idade, sexo, cidade, glicemia, pressao } = req.body;

    if (!idade || !sexo || !cidade || !glicemia || !pressao) {
      return res.status(400).json({ error: "Todos os campos são obrigatórios" });
    }

    const novoPaciente = {
      idade: Number(idade),
      sexo: sexo.trim().toUpperCase(),
      cidade,
      glicemia: Number(glicemia),
      pressao: Number(pressao),
      createdAt: new Date()
    };

    const docRef = await db.collection("patients").add(novoPaciente);

    res.json({ id: docRef.id, ...novoPaciente });

  } catch (err) {
    console.error("Erro ao criar paciente:", err);
    res.status(500).json({ error: "Erro interno ao criar paciente" });
  }
});

// List patients
app.get("/patients", async (req, res) => {
  try {
    const snapshot = await db.collection("patients").get();
    const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: "Erro ao listar pacientes" });
  }
});

// Criar registro
app.post("/patients/:id/records", async (req, res) => {
  try {
    const { id } = req.params;
    const { date, color, reason, rating } = req.body;

    const novo = {
      date,
      color,
      reason,
      rating,
      createdAt: new Date()
    };

    const doc = await db
      .collection("patients")
      .doc(id)
      .collection("records")
      .add(novo);

    res.json({ id: doc.id, ...novo });

  } catch (err) {
    console.error("Erro ao adicionar registro:", err);
    res.status(500).json({ error: "Erro ao criar registro" });
  }
});

// Listar registros
app.get("/patients/:id/records", async (req, res) => {
  try {
    const { id } = req.params;

    const snap = await db
      .collection("patients")
      .doc(id)
      .collection("records")
      .get();

    const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    res.json(list);
  } catch (err) {
    res.status(500).json({ error: "Erro ao listar registros" });
  }
});

// =========================
// ⚡ RUN
// =========================

app.listen(PORT, () => {
  console.log(`🔥 Backend Firestore rodando em http://localhost:${PORT}`);
});
