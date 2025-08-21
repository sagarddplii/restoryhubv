const XLSX = require('xlsx');

// Sample warranty data
const warrantyData = [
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
  {
    'IMEI': '555666777888999',
    'Model': 'iPad Pro 12.9"',
    'Purchase Date': '2024-02-10',
    'Warranty (months)': 18
  },
  {
    'IMEI': '111222333444555',
    'Model': 'iPhone 13',
    'Purchase Date': '2023-12-01',
    'Warranty (months)': 12
  },
  {
    'IMEI': '999888777666555',
    'Model': 'MacBook Pro 14"',
    'Purchase Date': '2024-04-05',
    'Warranty (months)': 24
  }
];

// Create workbook and worksheet
const workbook = XLSX.utils.book_new();
const worksheet = XLSX.utils.json_to_sheet(warrantyData);

// Add worksheet to workbook
XLSX.utils.book_append_sheet(workbook, worksheet, 'Warranty Data');

// Write to file
XLSX.writeFile(workbook, 'warranty.xlsx');

console.log('✅ Warranty Excel file created successfully!');
console.log('📊 Sample data:');
warrantyData.forEach(item => {
  console.log(`   IMEI: ${item.IMEI} | Model: ${item.Model} | Purchase: ${item['Purchase Date']} | Warranty: ${item['Warranty (months)']} months`);
});


