# 🚀 Running Frontend + Backend Together

## Quick Start

### Terminal 1 - Backend
```powershell
cd "path\to\your\backend"
npm start
```
**Backend will run on:** `http://localhost:3000`

### Terminal 2 - Frontend  
```powershell
cd "C:\newvolume V\cmd_gateway_frntend"
npm start
```
**Frontend will run on:** `http://localhost:3001`

---

## Testing Integration

### Option 1: Quick HTML Test (No React needed)
1. Make sure backend is running
2. Open in browser:
   ```
   C:\newvolume V\cmd_gateway_frntend\public\integration-test.html
   ```
3. Or use PowerShell:
   ```powershell
   Start-Process "C:\newvolume V\cmd_gateway_frntend\public\integration-test.html"
   ```

### Option 2: Full React App
1. Both terminals running (backend + frontend)
2. Browser auto-opens to: `http://localhost:3001`
3. Login with API key from backend

---

## Port Configuration

✅ **Backend:** Port 3000  
✅ **Frontend:** Port 3001  
✅ **API Calls:** Frontend → `http://localhost:3000`

This is configured in `.env`:
```
REACT_APP_API_URL=http://localhost:3000
PORT=3001
```

---

## Troubleshooting

### "Port 3000 already in use"
- Backend needs port 3000
- Frontend will auto-use 3001
- This is correct! ✅

### "Cannot connect to API"
- Check backend is running: `http://localhost:3000/health`
- Verify API key is correct
- Check CORS settings in backend

### "Invalid API Key"
- Copy API key from backend console output
- Paste without extra spaces
- Use the test HTML to verify backend works first

---

## Testing Checklist

Using `integration-test.html`:
- [ ] Health check works
- [ ] Auth /me returns user info
- [ ] Can list users (admin)
- [ ] Can list rules (admin)
- [ ] Can submit commands
- [ ] Can view command history
- [ ] Can view audit logs

Using React App (`npm start`):
- [ ] Login page loads
- [ ] Can login with API key
- [ ] Dashboard shows credits
- [ ] Can submit commands
- [ ] Can view history
- [ ] Admin can manage users
- [ ] Admin can manage rules
- [ ] Admin can view logs

---

## Default Admin API Key

The backend creates a default admin on first run. Check your backend console for:
```
Default Admin API Key: [your-key-here]
```

Use this key to login!
