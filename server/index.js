require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');
const XLSX = require('xlsx');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize Google Sheets API
const sheets = google.sheets({ version: 'v4' });

/**
 * Fetch warranty data from Google Sheets
 */
async function fetchFromGoogleSheets(imei) {
  try {
    const SHEET_ID = process.env.SHEET_ID;
    const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

    if (!SHEET_ID || !GOOGLE_API_KEY) {
      throw new Error('Google Sheets configuration missing');
    }

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SHEET_ID,
      range: 'A:D', // Columns A to D (IMEI, Model, Purchase Date, Warranty)
      key: GOOGLE_API_KEY,
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      throw new Error('No data found in Google Sheet');
    }

    // Skip header row and find device by IMEI
    const headers = rows[0];
    const dataRows = rows.slice(1);
    
    const deviceRow = dataRows.find(row => row[0] === imei);
    
    if (!deviceRow) {
      return { error: "IMEI not found" };
    }

    // Map data to expected format
    const device = {
      IMEI: deviceRow[0],
      Model: deviceRow[1],
      'Purchase Date': deviceRow[2],
      'Warranty (months)': parseInt(deviceRow[3])
    };

    return processWarrantyData(device);
  } catch (error) {
    console.error('Google Sheets API Error:', error.message);
    throw error;
  }
}

/**
 * Read warranty data from Excel file (fallback)
 */
function readFromExcel(imei) {
  try {
    const workbook = XLSX.readFile(path.join(__dirname, 'warranty.xlsx'));
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);
    
    const device = data.find(row => row.IMEI === imei);
    
    if (!device) {
      return { error: "IMEI not found" };
    }

    return processWarrantyData(device);
  } catch (error) {
    console.error('Excel file Error:', error.message);
    throw error;
  }
}

/**
 * Process warranty data and calculate expiry
 */
function processWarrantyData(device) {
  const purchaseDate = new Date(device['Purchase Date']);
  const warrantyMonths = parseInt(device['Warranty (months)']);
  const expiryDate = new Date(purchaseDate);
  expiryDate.setMonth(expiryDate.getMonth() + warrantyMonths);
  
  const currentDate = new Date();
  const warrantyValid = currentDate <= expiryDate;
  
  return {
    imei: device.IMEI,
    model: device.Model,
    purchaseDate: device['Purchase Date'],
    warrantyMonths: warrantyMonths,
    warrantyValid: warrantyValid,
    expiryDate: expiryDate.toISOString().split('T')[0]
  };
}

/**
 * Main warranty check function with fallback logic
 */
async function checkWarranty(imei) {
  try {
    // Try Google Sheets first if configured
    if (process.env.SHEET_ID && process.env.GOOGLE_API_KEY) {
      try {
        return await fetchFromGoogleSheets(imei);
      } catch (error) {
        console.log('Falling back to Excel file due to Google Sheets error');
      }
    }

    // Fallback to Excel file
    if (process.env.USE_EXCEL_FALLBACK !== 'false') {
      return readFromExcel(imei);
    }

    throw new Error('No data source configured');
  } catch (error) {
    console.error('Warranty check error:', error.message);
    return { error: "Error processing warranty data" };
  }
}

// API Routes

/**
 * GET /check-warranty?imei=123456789012345
 */
app.get('/check-warranty', async (req, res) => {
  try {
    const { imei } = req.query;
    
    if (!imei) {
      return res.status(400).json({ 
        error: "IMEI parameter is required",
        example: "/check-warranty?imei=123456789012345"
      });
    }

    const result = await checkWarranty(imei);
    
    if (result.error) {
      return res.status(404).json(result);
    }
    
    res.json(result);
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ error: "Internal server error" });
  }
});

/**
 * POST /api/check-warranty (maintains backward compatibility)
 */
app.post('/api/check-warranty', async (req, res) => {
  try {
    const { imei } = req.body;
    
    if (!imei) {
      return res.status(400).json({ error: "IMEI number is required" });
    }
    
    const result = await checkWarranty(imei);
    
    if (result.error) {
      return res.status(404).json(result);
    }
    
    res.json(result);
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ error: "Internal server error" });
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'ReStory Warranty API is running',
    timestamp: new Date().toISOString(),
    dataSource: process.env.SHEET_ID ? 'Google Sheets' : 'Excel File'
  });
});

/**
 * Root endpoint
 */
app.get('/', (req, res) => {
  res.json({
    message: 'ReStory Warranty API',
    version: '2.0.0',
    endpoints: {
      health: '/api/health',
      warrantyCheck: '/check-warranty?imei=123456789012345',
      warrantyCheckPost: '/api/check-warranty'
    }
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled Error:', error);
  res.status(500).json({ error: "Internal server error" });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 ReStory Warranty Server running on port ${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api`);
  console.log(`🔍 GET Warranty check: http://localhost:${PORT}/check-warranty?imei=123456789012345`);
  console.log(`🔍 POST Warranty check: http://localhost:${PORT}/api/check-warranty`);
  console.log(`📋 Data source: ${process.env.SHEET_ID ? 'Google Sheets' : 'Excel File'}`);
});

module.exports = app;

