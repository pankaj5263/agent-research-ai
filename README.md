# 🚀 AgentResearch AI

> A multi-agent AI system that performs deep research by planning, searching, verifying, and generating structured reports using coordinated AI agents.

---

## 🧠 Overview

**AgentResearch AI** is a production-grade multi-agent system built using modern AI frameworks.
It simulates how a team of intelligent agents collaborates to solve complex research problems.

Instead of a simple chatbot, this system:

* breaks down queries into steps
* gathers real-time data
* extracts insights
* verifies correctness
* generates structured, reliable reports

---

## 🔥 Key Features

### 🤖 Multi-Agent Architecture

A coordinated system of specialized agents:

* **Planner Agent** → breaks down user queries
* **Search Agent** → fetches real-time web data
* **Reader Agent** → extracts key insights
* **Verifier Agent** → removes hallucinations
* **Writer Agent** → generates structured reports

---

### 🔍 Real-Time Web Search

* Uses external APIs to fetch up-to-date information
* Not limited to LLM training data

---

### 🧪 Hallucination Reduction (Core Feature)

* Verifier agent filters incorrect or uncertain data
* Ensures higher accuracy and reliability

---

### 📊 Agent Step Visualization

Track how the system works internally:

* ✔ Planner creates steps
* ✔ Search fetches sources
* ✔ Reader extracts insights
* ✔ Verifier cleans data
* ✔ Writer generates report

---

### 📝 Structured Research Output

* Clean markdown reports
* headings, bullet points, summaries
* easy to read and export

---

---

### 🧾 Chat History & Sessions

* Store and revisit previous queries

---

## ⚙️ System Architecture

```
Frontend (React)
        ↓
Backend API (Node.js)
        ↓
LangGraph Orchestrator
        ↓
---------------------------------
| Planner Agent                |
| Search Agent (Tool)          |
| Reader Agent                |
| Verifier Agent              |
| Writer Agent                |
---------------------------------
        ↓
Final Structured Report
```

---

## 🔄 Pipeline

1. User submits a query
2. Planner Agent breaks it into steps
3. Search Agent fetches relevant data
4. Reader Agent extracts insights
5. Verifier Agent removes hallucinations
6. Writer Agent generates a structured report
7. Response is returned to the UI

---

## 🛠️ Tech Stack

### 🧠 AI & Backend

* **Node.js**
* **LangChain (JS)**
* **LangGraph**
* **OpenAI / Groq (LLM)**

---

### 🔍 External APIs

* **Tavily API** (web search)
* *(Optional: SerpAPI)*

---


---

### 🎨 Frontend

* **React (Vite)**
* **Shadcn UI**
* **Tailwind CSS**
* **React Markdown**

---

## 📁 Project Structure

```
multi-agent-app/
│
├── backend/
│   ├── agents/
│   │   ├── planner.js
│   │   ├── reader.js
│   │   ├── writer.js
│   │   ├── verifier.js
│   │
│   ├── tools/
│   │   ├── searchTool.js
│   │
│   ├── graph/
│   │   ├── workflow.js
│   │
│   ├── routes/
│   │   ├── chat.js
│   │
│   └── server.js
│
├── frontend/
│   ├── components/
│   ├── pages/
│   └── App.jsx
```

---

## 🚀 Getting Started

### 1️⃣ Clone the repo

```bash
git clone https://github.com/your-username/agentresearch-ai.git
cd agentresearch-ai
```

---

### 2️⃣ Install dependencies

```bash
cd backend
npm install
```

---

### 3️⃣ Setup environment variables

Create a `.env` file:

```env
OPENAI_API_KEY=your_key
TAVILY_API_KEY=your_key
```

---

### 4️⃣ Run the server

```bash
npm run dev
```

---

### 5️⃣ Run frontend

```bash
cd frontend
npm install
npm run dev
```

---

---

## 🎯 Why This Project Matters

This project demonstrates:

* ✅ Multi-agent orchestration
* ✅ Tool-based AI systems
* ✅ Retrieval & reasoning
* ✅ Hallucination mitigation
* ✅ Scalable system design

---

## 🧑‍💻 Author

**Pankaj Sharma**
Senior Associate Engineer | React.js | AI Systems Enthusiast

---

## ⭐ Show Your Support

If you found this project useful:

* ⭐ Star this repo
* 🍴 Fork it
* 🧠 Build your own agents

---

## 🔮 Future Vision

AgentResearch AI is a step toward building:

> Autonomous AI systems that can research, reason, and act like real engineers.
