# 🚀 Quick Start Guide

## Port Configuration ✅

- **Backend:** `http://localhost:3000` (C:\newvolume V\cmd_gateway_backend)
- **Frontend:** `http://localhost:3001` (C:\newvolume V\cmd_gateway_frntend)
- **No port conflicts!**

---

## Start Services

### 1️⃣ Start Backend First
```powershell
cd "C:\newvolume V\cmd_gateway_backend"
npm start
```
✅ Backend runs on port 3000

### 2️⃣ Start Frontend
```powershell
cd "C:\newvolume V\cmd_gateway_frntend"
npm start
```
✅ Frontend runs on port 3001

---

## Quick Test (No React Needed)

Before using the full React app, test backend connectivity:

```powershell
Start-Process "C:\newvolume V\cmd_gateway_frntend\public\integration-test.html"
```

This HTML page:
- ✅ Tests all backend endpoints
- ✅ Shows backend status (online/offline)
- ✅ Lets you submit commands
- ✅ No compilation needed!

---

## Access Your Apps

| Service | URL | What It Does |
|---------|-----|--------------|
| Backend API | http://localhost:3000 | REST API server |
| React Frontend | http://localhost:3001 | Full web interface |
| Test Page | Open HTML file | Quick API testing |

---

## Get Your API Key

When you start the backend, look for this in the console:

```
🔑 Default Admin User Created:
   Username: admin
   API Key: [your-key-here]
   Role: admin
```

Copy this API key and use it to login!

---

## Troubleshooting

### ❌ "Port 3000 already in use"
**Solution:** Backend is already running! Just start frontend.

### ❌ "Cannot connect to backend"
**Solution:** 
1. Make sure backend is running first
2. Check http://localhost:3000/health in browser
3. Should return: `{"status":"ok","service":"Command Gateway API"}`

### ❌ "Invalid API Key"
**Solution:**
1. Get fresh API key from backend console
2. Copy without extra spaces
3. Use the integration-test.html to verify it works

---

## Testing Checklist

✅ Backend health check works  
✅ Can authenticate with API key  
✅ Can submit commands  
✅ Can view command history  
✅ Admin can manage users  
✅ Admin can manage rules  
✅ Admin can view logs  

---

## Files Updated

✅ `.env` - Frontend port set to 3001  
✅ `integration-test.html` - All syntax errors fixed  
✅ `api.js` - Backend URL set to http://localhost:3000  

**Ready to run!** 🎉
