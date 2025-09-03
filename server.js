const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "cimatec",
  database: "peso_altura"
});

db.connect(err => {
  if (err) {
    console.error("Erro de conexão ao MySQL:", err);
    return;
  }
  console.log("Conectado ao MySQL!");
});

app.use(express.static(path.join(__dirname, "../frontend")));

function calcularIMC(peso, altura) {
  return (peso / (altura * altura)).toFixed(2);
}

function classificarIMC(imc) {
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 24.9) return "Peso normal";
  if (imc < 29.9) return "Sobrepeso";
  if (imc < 34.9) return "Obesidade Grau I";
  if (imc < 39.9) return "Obesidade Grau II";
  return "Obesidade Grau III";
}

app.post("/cadastrar", (req, res) => {
  const { peso, altura } = req.body;

  if (!peso || !altura) {
    return res.status(400).json({ message: "Peso e altura são obrigatórios!" });
  }

  const imc = calcularIMC(peso, altura);
  const classificacao = classificarIMC(imc);

  const sql = "INSERT INTO Pessoas (peso, altura, imc, classificacao) VALUES (?, ?, ?, ?)";
  db.query(sql, [peso, altura, imc, classificacao], (err, result) => {
    if (err) {
      console.error("Erro ao inserir:", err);
      return res.status(500).json({ message: "Erro ao salvar no banco" });
    }
    res.json({
      message: "Cadastro realizado com sucesso!",
      imc,
      classificacao
    });
  });
});

app.get("/pessoas", (req, res) => {
  db.query("SELECT * FROM Pessoas", (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Erro ao consultar banco" });
    }
    res.json(results);
  });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../atividade/front.html"));
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
