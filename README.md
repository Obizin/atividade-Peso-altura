# 📑 Documentação – Sistema de Cadastro de Peso e Altura  

## 1. Requisitos de Infraestrutura  

### 🔧 Hardware mínimo  
- Processador: Dual Core 2.0 GHz ou superior  
- Memória RAM: 4 GB  
- Armazenamento: 500 MB livres para aplicação + espaço para banco de dados  
- Rede: Conexão com internet (caso necessário para dependências ou APIs externas)  

### 🖥️ Software necessário  
- **Sistema Operacional**: Windows, Linux ou macOS  
- **Node.js**: versão 18 ou superior  
- **npm**: versão compatível com Node.js instalado  
- **MySQL Server**: versão 8.0 ou superior  
- **Navegador Web**: Google Chrome, Mozilla Firefox ou Edge  

### 📦 Dependências do Projeto (instaladas via npm)  
\`\`\`bash
npm install express mysql2 body-parser cors
\`\`\`

### 📂 Estrutura de Pastas  
\`\`\`
projeto-peso-altura/
│
├── backend/
│   └── server.js
│
├── frontend/
│   └── front.html
│
└── banco.sql
\`\`\`

---

## 2. Integração com API de IMC  

### 🔗 Descrição da API  
Foi integrada ao sistema uma **API interna de cálculo de IMC** (Índice de Massa Corporal).  
Essa API é executada no backend Node.js e é responsável por:  
- Calcular o **IMC** automaticamente ao cadastrar peso e altura.  
- Classificar o resultado em:  
  - Abaixo do peso  
  - Peso normal  
  - Sobrepeso  
  - Obesidade Grau I  
  - Obesidade Grau II  
  - Obesidade Grau III  

### 📌 Rotas disponíveis  

#### 1. **Cadastrar pessoa**  
- **URL**: `http://localhost:3001/cadastrar`  
- **Método**: `POST`  
- **Body (JSON)**:  
\`\`\`json
{
  "peso": 70,
  "altura": 1.75
}
\`\`\`  

- **Resposta (JSON)**:  
\`\`\`json
{
  "message": "Cadastro realizado com sucesso!",
  "imc": "22.86",
  "classificacao": "Peso normal"
}
\`\`\`  

---

#### 2. **Listar pessoas cadastradas**  
- **URL**: `http://localhost:3001/pessoas`  
- **Método**: `GET`  
- **Resposta (JSON)**:  
\`\`\`json
[
  {
    "id": 1,
    "peso": 70.00,
    "altura": 1.75,
    "imc": 22.86,
    "classificacao": "Peso normal"
  },
  {
    "id": 2,
    "peso": 95.00,
    "altura": 1.70,
    "imc": 32.87,
    "classificacao": "Obesidade Grau I"
  }
]
\`\`\`

---

### 🗄️ Estrutura da Tabela no Banco  
\`\`\`sql
CREATE TABLE Pessoas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  peso DECIMAL(5,2) NOT NULL,
  altura DECIMAL(4,2) NOT NULL,
  imc DECIMAL(5,2),
  classificacao VARCHAR(50)
);
\`\`\`

---

## 3. Fluxo da Aplicação  

1. Usuário acessa o `front.html` no navegador.  
2. Preenche peso e altura no formulário.  
3. O frontend envia os dados via `fetch` para o backend (`/cadastrar`).  
4. O backend:  
   - Calcula o **IMC** e a **classificação**;  
   - Salva no banco de dados MySQL;  
   - Retorna a resposta com IMC e classificação.  
5. O frontend exibe a mensagem e os resultados para o usuário.  
