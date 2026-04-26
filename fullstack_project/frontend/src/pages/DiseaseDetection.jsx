import React, { useState } from 'react';
import api from '../api';
import { Upload, Activity } from 'lucide-react';

const DiseaseDetection = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await api.post('/disease/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert('Error analyzing image. Please ensure the ML service is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Crop Disease Detection</h1>
      
      <div className="glass-panel" style={{ textAlign: 'center' }}>
        <div 
          style={{ 
            border: '2px dashed rgba(255,255,255,0.2)', 
            padding: '2rem', 
            borderRadius: '12px',
            marginBottom: '1.5rem',
            position: 'relative'
          }}
        >
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleFileChange} 
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
          />
          {preview ? (
            <img src={preview} alt="Preview" style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: '8px' }} />
          ) : (
            <div style={{ color: 'var(--text-secondary)' }}>
              <Upload size={48} style={{ marginBottom: '1rem', color: 'var(--primary)' }} />
              <p>Drag & Drop or Click to Upload Leaf Image</p>
            </div>
          )}
        </div>

        <button 
          className="btn" 
          onClick={handleUpload} 
          disabled={!file || loading}
          style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
        >
          {loading ? 'Analyzing...' : <><Activity size={20} /> Analyze Image</>}
        </button>

        {result && (
          <div className="animate-fade" style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px', border: '1px solid var(--primary)' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Analysis Result</h3>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Detected: {result.prediction}</p>
            <p style={{ color: 'var(--text-secondary)' }}>Confidence: {(result.confidence * 100).toFixed(1)}%</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiseaseDetection;
