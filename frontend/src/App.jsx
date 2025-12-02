import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [prompt, setPrompt] = useState('');
  const [generatedText, setGeneratedText] = useState('');

  useEffect(() => {
    chrome.storage.sync.get('formData', (data) => {
      if (data.formData) {
        setFormData(data.formData);
      }
    });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    chrome.storage.sync.set({ formData });
  };

  const handleFillForm = () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, { action: "fillForm" });
    });
  };

  const handleGenerate = async () => {
    setGeneratedText("Generating response...")
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });
    const data = await response.json();
    setGeneratedText(data.generatedText ? data.generatedText : "Failed to generate response.");
  };

  return (
    <>
      <h1>FillMentor</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <textarea
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        ></textarea>
        <button type="submit">Save</button>
      </form>
      <button id="fill-form" onClick={handleFillForm}>
        Fill Form
      </button>

      <div className="ai-generator">
        <h2>AI Text Generator</h2>
        <textarea
          id="ai-prompt"
          placeholder="Enter a prompt..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        ></textarea>
        <button id="generate-text" onClick={handleGenerate}>
          Generate
        </button>
        <div id="generated-text">{generatedText}</div>
      </div>
    </>
  );
}

export default App;
