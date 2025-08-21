const XLSX = require('xlsx');
const fs = require('fs');

// Function to import warranty data from CSV
function importFromCSV(csvFilePath) {
  try {
    // Read the CSV file
    const csvData = fs.readFileSync(csvFilePath, 'utf8');
    
    // Parse CSV data
    const lines = csvData.split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    
    const warrantyData = [];
    
    // Process each line (skip header)
    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim()) {
        const values = lines[i].split(',').map(v => v.trim());
        const row = {};
        
        headers.forEach((header, index) => {
          row[header] = values[index];
        });
        
        warrantyData.push(row);
      }
    }
    
    // Create Excel file
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(warrantyData);
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Warranty Data');
    XLSX.writeFile(workbook, 'warranty.xlsx');
    
    console.log('✅ Data imported successfully from CSV!');
    console.log(`📊 Total customers imported: ${warrantyData.length}`);
    
  } catch (error) {
    console.error('❌ Error importing CSV:', error.message);
    console.log('\n📋 Expected CSV format:');
    console.log('IMEI,Model,Purchase Date,Warranty (months)');
    console.log('123456789012345,iPhone 14 Pro,2024-01-15,12');
  }
}

// Usage example:
// importFromCSV('warranty-data.csv');

console.log('📋 To import from CSV:');
console.log('1. Create a CSV file with your warranty data');
console.log('2. Update the file path in this script');
console.log('3. Run: node import-from-csv.js');
console.log('\n📊 Expected CSV format:');
console.log('IMEI,Model,Purchase Date,Warranty (months)');
console.log('123456789012345,iPhone 14 Pro,2024-01-15,12');
console.log('987654321098765,MacBook Air M2,2024-03-20,24');


