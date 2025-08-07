import React, { useState } from 'react';
import Tesseract from 'tesseract.js';
import './App.css';

function App() {
  const [image, setImage] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    setText('');
    setError('');
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleExtractText = async () => {
    if (!image) return;
    setLoading(true);
    setText('');
    setError('');
    try {
      const result = await Tesseract.recognize(image, 'eng', {
        langPath: 'https://tessdata.projectnaptha.com/4.0.0_best',

        logger: (m) => console.log(m),
      });
      setText(result.data.text);
    } catch (err) {
      setError('Failed to extract text.');
    }
    setLoading(false);
  };

  return (
    <div className="ocr-container">
      <h1>React OCR Tool (Tesseract.js)</h1>
      <input type="file" accept="image/*" onChange={handleImageChange} />
      {image && (
        <div className="image-preview">
          <img src={image} alt="Preview" style={{ maxWidth: '300px', margin: '20px 0' }} />
        </div>
      )}
      <button onClick={handleExtractText} disabled={!image || loading}>
        {loading ? 'Extracting...' : 'Extract Text'}
      </button>
      {error && <div className="error">{error}</div>}
      {text && (
        <div className="result">
          <h2>Extracted Text:</h2>
          <pre>{text}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
