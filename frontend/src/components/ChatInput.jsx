import { useState } from "react";

export default function ChatInput({ onSubmit }) {
  const [query, setQuery] = useState("");

  const handleSubmit = () => {
    if (!query) return;
    onSubmit(query);
    setQuery("");
  };

  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ask something..."
        style={{ flex: 1, padding: "10px" }}
      />
      <button onClick={handleSubmit}>Ask</button>
    </div>
  );
}