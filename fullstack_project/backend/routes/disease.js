const express = require('express');
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: 'No image uploaded' });
    }

    const formData = new FormData();
    formData.append('file', fs.createReadStream(req.file.path));

    // Send to FastAPI ML service
    // Assuming ML service runs on port 8000
    const mlResponse = await axios.post('http://localhost:8000/predict', formData, {
      headers: {
        ...formData.getHeaders()
      }
    });

    // Delete temp file
    fs.unlinkSync(req.file.path);

    res.json(mlResponse.data);
  } catch (err) {
    console.error(err);
    if (req.file) fs.unlinkSync(req.file.path);
    res.status(500).json({ msg: 'Error processing image', error: err.message });
  }
});

module.exports = router;
