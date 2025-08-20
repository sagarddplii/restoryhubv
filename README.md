# ReStory - Premium Pre-Owned Apple Products

A complete full-stack warranty checking system for premium pre-owned Apple products. Built with React, TypeScript, Node.js, and Express.

![ReStory Logo](public/restory-logo.svg)

## 🌟 Features

### Frontend (React + TypeScript)
- ✅ Modern, responsive design with Tailwind CSS
- ✅ Active navigation with section highlighting
- ✅ Custom ReStory branding (black, green, white theme)
- ✅ Warranty checking system with real-time validation
- ✅ Professional UI with smooth animations
- ✅ Mobile-first responsive design

### Backend (Node.js + Express)
- ✅ RESTful API with Express.js
- ✅ Excel file processing for warranty data
- ✅ IMEI-based warranty lookup system
- ✅ Automatic expiry date calculation
- ✅ CORS enabled for frontend integration
- ✅ Error handling and validation

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/restory-hub.git
cd restory-hub
```

2. **Install Frontend Dependencies**
```bash
npm install
```

3. **Install Backend Dependencies**
```bash
cd server
npm install
cd ..
```

4. **Setup Warranty Data**
Create a `warranty.xlsx` file in the `server` folder with this structure:

| IMEI | Model | Purchase Date | Warranty (months) |
|------|-------|---------------|-------------------|
| 123456789012345 | iPhone 14 Pro | 2024-01-15 | 12 |
| 987654321098765 | MacBook Air M2 | 2024-03-20 | 24 |

5. **Run the Application**

**Terminal 1 - Backend:**
```bash
cd server
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## 🌐 Access Points

- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:3001
- **Warranty Check**: http://localhost:8080/warranty-check

## 📁 Project Structure

```
restory-hub/
├── src/                          # Frontend React code
│   ├── components/               # React components
│   ├── pages/                   # Page components
│   │   ├── Index.tsx           # Landing page
│   │   └── WarrantyCheck.tsx   # Warranty check page
│   ├── hooks/                   # Custom React hooks
│   └── App.tsx                 # Main app component
├── server/                      # Backend Node.js code
│   ├── server.js               # Express server
│   ├── package.json            # Backend dependencies
│   ├── warranty.xlsx           # Warranty data
│   └── README.md               # Backend instructions
├── public/                      # Static assets
└── package.json                # Frontend dependencies
```

## 🔧 API Endpoints

### Health Check
```bash
GET http://localhost:3001/api/health
```

### Warranty Check
```bash
POST http://localhost:3001/api/check-warranty
Content-Type: application/json

{
  "imei": "123456789012345"
}
```

**Response:**
```json
{
  "model": "iPhone 14 Pro",
  "purchaseDate": "2024-01-15",
  "warrantyMonths": 12,
  "expiryDate": "2025-01-15",
  "status": "Under Warranty"
}
```

## 🛠️ Development

### Frontend Commands
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend Commands
```bash
npm run server       # Start production server
npm run dev          # Start development server (with nodemon)
npm start            # Start production server
```

## 📊 Adding Real Warranty Data

### Method 1: Direct Excel Editing
1. Open `server/warranty.xlsx` in Excel or Google Sheets
2. Add your customer data in the existing format
3. Save the file

### Method 2: Using Scripts
```bash
cd server
node add-real-data.js    # Edit this file with your data
node import-from-csv.js  # Import from CSV file
```

## 🎨 Customization

### Branding
- **Colors**: Black, Green (#22c55e), White
- **Logo**: Located in `public/restory-logo.svg`
- **Font**: System fonts with custom typography

### Styling
- **Framework**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React

## 🔍 Troubleshooting

### Common Issues

1. **Port already in use**
   - Frontend: Change port in `vite.config.ts`
   - Backend: Change PORT in `server/server.js`

2. **Excel file not found**
   - Ensure `warranty.xlsx` is in the `server` folder
   - Check file permissions

3. **CORS errors**
   - Backend CORS is already configured
   - Check if backend is running on port 3001

4. **IMEI not found**
   - Verify IMEI exists in the Excel file
   - Check Excel file format and column names

## 📞 Contact Information

**ReStory Store**
- **Phone**: +91 98445 51616
- **Address**: Plot No # 5730, Congress Rd, Beside Hotel Masterchef, Ashraywadi, Maratha Colony, Tilakwadi, Belagavi, Karnataka 590006
- **Email**: info@restory.com

## 🎯 Future Enhancements

- [ ] User authentication system
- [ ] Admin dashboard for warranty management
- [ ] Email notifications for warranty expiry
- [ ] Mobile app development
- [ ] Integration with Apple's warranty system
- [ ] Multi-language support

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## ⭐ Support

If you find this project helpful, please give it a star on GitHub!

---

**Built with ❤️ for ReStory - Premium Pre-Owned Apple Products**
