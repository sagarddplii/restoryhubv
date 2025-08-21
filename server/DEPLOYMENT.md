# 🚀 Deployment Guide - ReStory Warranty API

## 📋 Prerequisites

### 1. Google Sheets Setup
1. **Create a Google Sheet** with this format:
   ```
   | IMEI | Model | Purchase Date | Warranty (months) |
   |------|-------|---------------|-------------------|
   | 123456789012345 | iPhone 14 Pro | 2024-01-15 | 12 |
   | 987654321098765 | MacBook Air M2 | 2024-03-20 | 24 |
   ```

2. **Get Sheet ID**: From the URL `https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit`
   - Copy the `YOUR_SHEET_ID` part

3. **Enable Google Sheets API**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing
   - Enable Google Sheets API
   - Create API Key
   - Restrict API Key to Google Sheets API only

### 2. Environment Variables
Set these in your deployment platform:

```bash
SHEET_ID=your_google_sheet_id_here
GOOGLE_API_KEY=your_google_api_key_here
PORT=3001
NODE_ENV=production
USE_EXCEL_FALLBACK=false
```

## 🌐 Render Deployment

### Step 1: Connect Repository
1. **Sign up/Login** to [Render](https://render.com)
2. **Connect** your GitHub repository
3. **Select** the repository

### Step 2: Configure Service
1. **Service Type**: Web Service
2. **Name**: `restory-warranty-api`
3. **Environment**: Node
4. **Build Command**: `cd server && npm install`
5. **Start Command**: `cd server && npm start`
6. **Root Directory**: Leave empty (or set to `server` if needed)

### Step 3: Environment Variables
Add these in Render dashboard:
```
SHEET_ID=your_google_sheet_id_here
GOOGLE_API_KEY=your_google_api_key_here
NODE_ENV=production
```

### Step 4: Deploy
1. **Click** "Create Web Service"
2. **Wait** for build to complete
3. **Test** your API endpoints

## 🔧 Local Development

### Install Dependencies
```bash
cd server
npm install
```

### Create .env file
```bash
# Create .env file in server directory
SHEET_ID=your_google_sheet_id_here
GOOGLE_API_KEY=your_google_api_key_here
PORT=3001
NODE_ENV=development
USE_EXCEL_FALLBACK=true
```

### Run Development Server
```bash
npm run dev
```

## 📡 API Endpoints

### Health Check
```bash
GET https://your-app.onrender.com/api/health
```

### Warranty Check (GET)
```bash
GET https://your-app.onrender.com/check-warranty?imei=123456789012345
```

### Warranty Check (POST)
```bash
POST https://your-app.onrender.com/api/check-warranty
Content-Type: application/json

{
  "imei": "123456789012345"
}
```

## 🔍 Testing

### Test with curl
```bash
# Health check
curl https://your-app.onrender.com/api/health

# Warranty check
curl "https://your-app.onrender.com/check-warranty?imei=123456789012345"
```

### Test with Postman
1. **Import** the collection
2. **Update** the base URL
3. **Test** all endpoints

## 🛠️ Troubleshooting

### Common Issues

1. **"Google Sheets configuration missing"**
   - Check if `SHEET_ID` and `GOOGLE_API_KEY` are set
   - Verify API key has Google Sheets API enabled

2. **"IMEI not found"**
   - Check if IMEI exists in your Google Sheet
   - Verify sheet format matches expected structure

3. **"No data found in Google Sheet"**
   - Check if sheet is shared publicly or API key has access
   - Verify sheet ID is correct

4. **Build fails on Render**
   - Check if `package.json` has correct start script
   - Verify all dependencies are listed

### Logs
Check Render logs for detailed error messages:
1. Go to your service dashboard
2. Click "Logs" tab
3. Look for error messages

## 🔒 Security

### API Key Security
- ✅ Restrict API key to Google Sheets API only
- ✅ Set up IP restrictions if needed
- ✅ Use environment variables (never hardcode)

### CORS Configuration
- ✅ CORS is enabled for frontend integration
- ✅ Configure specific origins in production if needed

## 📊 Monitoring

### Health Check
Monitor your API health:
```bash
curl https://your-app.onrender.com/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "ReStory Warranty API is running",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "dataSource": "Google Sheets"
}
```

## 🚀 Production Checklist

- [ ] Google Sheets API enabled
- [ ] Environment variables set
- [ ] API key restricted
- [ ] CORS configured
- [ ] Health check working
- [ ] Warranty check working
- [ ] Error handling tested
- [ ] Logs monitored

## 📞 Support

For issues:
1. Check Render logs
2. Verify environment variables
3. Test API endpoints
4. Check Google Sheets API status

