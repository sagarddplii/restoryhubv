const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API endpoint: GET /api/check-warranty?imei=IMEI_NUMBER
app.get('/api/check-warranty', async (req, res) => {
  try {
    const { imei } = req.query;
    
    if (!imei) {
      return res.status(400).json({ 
        error: "IMEI parameter is required",
        example: "/api/check-warranty?imei=123456789012345"
      });
    }

    const SHEET_ID = process.env.SHEET_ID;
    const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

    if (!SHEET_ID || !GOOGLE_API_KEY) {
      return res.status(500).json({ 
        error: "Google Sheets configuration missing" 
      });
    }

    // Fetch data from Google Sheets (IMEI, Model, Purchase Date, Warranty Months)
    const response = await axios.get(
      `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/A:D?key=${GOOGLE_API_KEY}`
    );

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      return res.status(404).json({ 
        error: "No data found in Google Sheet" 
      });
    }

    // Skip header row and find matching IMEI
    const dataRows = rows.slice(1);
    const matchingRow = dataRows.find(row => 
      row[0] && row[0].toString() === imei.toString()
    );

    if (!matchingRow) {
      return res.json({ 
        message: "IMEI not found" 
      });
    }

    // Calculate warranty expiry
    const purchaseDate = new Date(matchingRow[2]); // Purchase Date
    const warrantyMonths = parseInt(matchingRow[3]) || 0; // Warranty Months
    const expiryDate = new Date(purchaseDate);
    expiryDate.setMonth(expiryDate.getMonth() + warrantyMonths);
    
    const currentDate = new Date();
    const isUnderWarranty = currentDate <= expiryDate;

    // Return warranty info
    const warrantyInfo = {
      imei: matchingRow[0],
      model: matchingRow[1],
      purchaseDate: matchingRow[2],
      warrantyMonths: warrantyMonths,
      expiryDate: expiryDate.toISOString().split('T')[0],
      status: isUnderWarranty ? "Under Warranty" : "Expired"
    };

    res.json(warrantyInfo);

  } catch (error) {
    console.error('API Error:', error.message);
    
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ 
        error: "Google Sheet not found or not accessible" 
      });
    }
    
    res.status(500).json({ 
      error: "Internal server error" 
    });
  }
});

// POST endpoint for backward compatibility
app.post('/api/check-warranty', async (req, res) => {
  try {
    const { imei } = req.body;
    
    if (!imei) {
      return res.status(400).json({ error: "IMEI number is required" });
    }

    const SHEET_ID = process.env.SHEET_ID;
    const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

    if (!SHEET_ID || !GOOGLE_API_KEY) {
      return res.status(500).json({ 
        error: "Google Sheets configuration missing" 
      });
    }

    // Fetch data from Google Sheets
    const response = await axios.get(
      `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/A:D?key=${GOOGLE_API_KEY}`
    );

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      return res.status(404).json({ 
        error: "No data found in Google Sheet" 
      });
    }

    // Skip header row and find matching IMEI
    const dataRows = rows.slice(1);
    const matchingRow = dataRows.find(row => 
      row[0] && row[0].toString() === imei.toString()
    );

    if (!matchingRow) {
      return res.status(404).json({ 
        message: "IMEI not found" 
      });
    }

    // Calculate warranty expiry
    const purchaseDate = new Date(matchingRow[2]);
    const warrantyMonths = parseInt(matchingRow[3]) || 0;
    const expiryDate = new Date(purchaseDate);
    expiryDate.setMonth(expiryDate.getMonth() + warrantyMonths);
    
    const currentDate = new Date();
    const isUnderWarranty = currentDate <= expiryDate;

    const warrantyInfo = {
      imei: matchingRow[0],
      model: matchingRow[1],
      purchaseDate: matchingRow[2],
      warrantyMonths: warrantyMonths,
      expiryDate: expiryDate.toISOString().split('T')[0],
      status: isUnderWarranty ? "Under Warranty" : "Expired"
    };

    res.json(warrantyInfo);

  } catch (error) {
    console.error('API Error:', error.message);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'ReStory Warranty API is running',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'ReStory Warranty API',
    endpoints: {
      health: '/api/health',
      warrantyCheck: '/api/check-warranty?imei=123456789012345'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 ReStory Warranty Server running on port ${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api`);
  console.log(`🔍 GET Warranty check: http://localhost:${PORT}/api/check-warranty?imei=123456789012345`);
  console.log(`🔍 POST Warranty check: http://localhost:${PORT}/api/check-warranty`);
});

module.exports = app;
