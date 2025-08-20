# ReStory Warranty Backend

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Warranty Excel File
Create a file named `warranty.xlsx` in the `server` folder with the following structure:

| IMEI | Model | Purchase Date | Warranty (months) |
|------|-------|---------------|-------------------|
| 123456789012345 | iPhone 14 Pro | 2024-01-15 | 12 |
| 987654321098765 | MacBook Air | 2024-03-20 | 24 |
| 555666777888999 | iPad Pro | 2024-02-10 | 18 |

### 3. Run the Server
```bash
npm run server
# or
npm start
# or for development with auto-restart
npm run dev
```

### 4. API Endpoints
- **Health Check**: `GET http://localhost:3001/api/health`
- **Warranty Check**: `POST http://localhost:3001/api/check-warranty`

### 5. Example API Usage
```bash
curl -X POST http://localhost:3001/api/check-warranty \
  -H "Content-Type: application/json" \
  -d '{"imei": "123456789012345"}'
```

## File Structure
```
server/
├── package.json
├── server.js
├── warranty.xlsx (create this file)
└── README.md
```
