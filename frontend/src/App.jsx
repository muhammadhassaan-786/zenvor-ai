import React, { useState } from 'react';
import { Upload, Eye, Layout, Loader2, FileDown, Box, ChevronRight } from 'lucide-react';
import { TextBlock } from './components/TextBlock';
import { TableBlock } from './components/TableBlock';
import { DiagramBlock } from './components/DiagramBlock';
import './App.css';

function App() {
  const [blocks, setBlocks] = useState([]);
  const [generatedHtml, setGeneratedHtml] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [activeTab, setActiveTab] = useState("generator");

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setGeneratedHtml("");
    setBlocks([]);
    setLoading(true);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const [analysisRes, genRes] = await Promise.all([
        fetch('/api/parse-doc', { method: 'POST', body: formData }),
        fetch('/api/generate-doc', { method: 'POST', body: formData })
      ]);

      const analysisData = await analysisRes.json();
      const genData = await genRes.json();

      setBlocks(analysisData.blocks || []);
      setGeneratedHtml(genData.html || "");
    } catch (err) {
      console.error(err);
      alert("Check backend status.");
    } finally {
      setLoading(false);
    }
  };

  const downloadPdf = async () => {
    if (!generatedHtml) return;
    setLoading(true);

    try {
      const response = await fetch('/api/export-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ html: generatedHtml }),
      });

      if (!response.ok) throw new Error("Server failed to generate PDF");

      const blob = await response.blob();
      
      // Verification: Check if blob has content
      if (blob.size === 0) throw new Error("Received empty PDF file");

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Zenvor_Export_${Date.now()}.pdf`);
      document.body.appendChild(link);
      link.click();
      
      // Clean up
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert("PDF Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-brand">
          <Box className="brand-icon" size={20} />
          <h1>ZENVOR<span>.AI</span></h1>
        </div>
        <div className="nav-actions">
          {generatedHtml && (
            <button className="action-btn primary" onClick={downloadPdf} disabled={loading}>
              <FileDown size={16} /> {loading ? "Generating..." : "Save as PDF"}
            </button>
          )}
        </div>
      </nav>

      <main className="dashboard">
        <aside className="sidebar">
          <label className="upload-trigger">
            <Upload size={20} />
            <span>Upload Sketch</span>
            <input type="file" hidden onChange={handleUpload} />
          </label>
          {preview && (
            <div className="sketch-preview-container">
              <p className="label">ORIGINAL SKETCH</p>
              <img src={preview} alt="Source" />
            </div>
          )}
        </aside>

        <section className="main-view">
          <div className="view-tabs">
            <button className={activeTab === 'generator' ? 'active' : ''} onClick={() => setActiveTab('generator')}>
              <Eye size={16} /> Document Maker
            </button>
            <button className={activeTab === 'analysis' ? 'active' : ''} onClick={() => setActiveTab('analysis')}>
              <Layout size={16} /> Decomposition
            </button>
          </div>

          <div className="canvas">
            {loading ? (
              <div className="loader">
                <Loader2 className="spin" size={48} />
                <h2>Zenvor Engine Running...</h2>
                <p>Ensuring A4 compatibility and generating file...</p>
              </div>
            ) : activeTab === 'generator' && generatedHtml ? (
              <div className="preview-container">
                <iframe srcDoc={generatedHtml} title="Output" className="document-frame" />
              </div>
            ) : activeTab === 'analysis' && blocks.length > 0 ? (
              <div className="feed">
                {blocks.map((block, i) => (
                   <div key={i} className="block-wrapper">
                      <div className="block-type-tag">{block.type}</div>
                      {block.type === 'text' && <TextBlock content={block.content} />}
                      {block.type === 'table' && <TableBlock content={block.content} />}
                      {block.type === 'diagram' && <DiagramBlock description={block.description} />}
                   </div>
                ))}
              </div>
            ) : (
              <div className="empty-prompt">
                <Upload size={64} />
                <h3>Upload a handwritten doc to begin</h3>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;