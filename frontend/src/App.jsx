import { useState } from "react";
import axios from "axios";
import ChatInput from "./components/ChatInput";
import ReportView from "./components/ReportView";

function App() {
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);

  const handleQuery = async (query) => {
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:8080/",
        { query }
      );

      setReport(res.data.report);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "20px" }}>
      <h1>AgentResearch AI</h1>

      <ChatInput onSubmit={handleQuery} />

      {loading && <p>Loading...</p>}

      {report && <ReportView report={report} />}
    </div>
  );
}

export default App;