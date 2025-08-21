const XLSX = require('xlsx');

// ADD YOUR REAL WARRANTY DATA HERE
// Replace the sample data below with your actual customer data
const realWarrantyData = [
  // Example format - replace with your real data:
  {
    'IMEI': '123456789012345',
    'Model': 'iPhone 14 Pro',
    'Purchase Date': '2024-01-15',
    'Warranty (months)': 12
  },
  {
    'IMEI': '987654321098765',
    'Model': 'MacBook Air M2',
    'Purchase Date': '2024-03-20',
    'Warranty (months)': 24
  },
  // ADD MORE CUSTOMERS HERE...
  // Copy and paste the format above for each customer
];

// Create workbook and worksheet
const workbook = XLSX.utils.book_new();
const worksheet = XLSX.utils.json_to_sheet(realWarrantyData);

// Add worksheet to workbook
XLSX.utils.book_append_sheet(workbook, worksheet, 'Warranty Data');

// Write to file (this will replace the existing warranty.xlsx)
XLSX.writeFile(workbook, 'warranty.xlsx');

console.log('✅ Real warranty data added successfully!');
console.log(`📊 Total customers: ${realWarrantyData.length}`);
console.log('\n📋 Data format reminder:');
console.log('- IMEI: Device IMEI number (15 digits)');
console.log('- Model: Device model name');
console.log('- Purchase Date: YYYY-MM-DD format');
console.log('- Warranty (months): Number of months warranty is valid');


