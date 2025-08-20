const express = require('express');
const cors = require('cors');
const XLSX = require('xlsx');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Function to read Excel file and find warranty info
function checkWarranty(imei) {
  try {
    // Read the Excel file
    const workbook = XLSX.readFile(path.join(__dirname, 'warranty.xlsx'));
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    
    // Convert to JSON
    const data = XLSX.utils.sheet_to_json(worksheet);
    
    // Find the device by IMEI
    const device = data.find(row => row.IMEI === imei);
    
    if (!device) {
      return { error: "Device not found" };
    }
    
    // Calculate expiry date
    const purchaseDate = new Date(device['Purchase Date']);
    const warrantyMonths = parseInt(device['Warranty (months)']);
    const expiryDate = new Date(purchaseDate);
    expiryDate.setMonth(expiryDate.getMonth() + warrantyMonths);
    
    // Check if warranty is expired
    const currentDate = new Date();
    const status = currentDate <= expiryDate ? "Under Warranty" : "Expired";
    
    return {
      model: device.Model,
      purchaseDate: device['Purchase Date'],
      warrantyMonths: warrantyMonths,
      expiryDate: expiryDate.toISOString().split('T')[0],
      status: status
    };
  } catch (error) {
    console.error('Error reading warranty data:', error);
    return { error: "Error processing warranty data" };
  }
}

// API Routes
app.post('/api/check-warranty', (req, res) => {
  const { imei } = req.body;
  
  if (!imei) {
    return res.status(400).json({ error: "IMEI number is required" });
  }
  
  const result = checkWarranty(imei);
  
  if (result.error) {
    return res.status(404).json(result);
  }
  
  res.json(result);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'ReStory Warranty API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 ReStory Warranty Server running on port ${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api`);
  console.log(`🔍 Warranty check: POST http://localhost:${PORT}/api/check-warranty`);
});
