# Command Gateway Frontend

A modern, responsive React frontend for the Command Gateway project - a secure command execution platform with credit-based access control and comprehensive admin management.

## Features

### User Features
- **API Key Authentication** - Secure login using API keys
- **User Dashboard** - View available credits and command statistics
- **Command Submission** - Submit commands with real-time status updates
- **Command History** - Browse and filter all submitted commands with results
- **Responsive Design** - Works seamlessly on desktop and mobile devices

### Admin Features
- **Admin Dashboard** - System-wide statistics and overview
- **User Management** - Create users, assign credits, manage accounts
- **Rule Management** - Add/delete regex validation rules with validation
- **Audit Logs** - Monitor all system activity and user actions

## Tech Stack

- **React 18** - Modern React with hooks
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API calls
- **TailwindCSS** - Utility-first CSS framework
- **React Scripts** - Zero-config build tooling

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API server running (see backend documentation)

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd cmd_gateway_frntend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and set your API URL:
   ```env
   REACT_APP_API_URL=http://localhost:3000/api
   ```

## Running the Application

### Development Mode

Start the development server with hot reloading:

```bash
npm start
```

The application will open automatically at [http://localhost:3000](http://localhost:3000)

### Production Build

Create an optimized production build:

```bash
npm run build
```

The build files will be in the `build/` directory.

### Testing

Run the test suite:

```bash
npm test
```

## Project Structure

```
cmd_gateway_frntend/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── Alert.jsx          # Alert notifications
│   │   ├── Button.jsx         # Button component
│   │   ├── Card.jsx           # Card container
│   │   ├── Input.jsx          # Form input
│   │   ├── Modal.jsx          # Modal dialog
│   │   ├── Navbar.jsx         # Navigation bar
│   │   ├── ProtectedRoute.jsx # Route protection
│   │   └── Table.jsx          # Data table
│   ├── context/               # React Context
│   │   └── AuthContext.jsx    # Authentication state
│   ├── pages/                 # Page components
│   │   ├── Login.jsx          # Login page
│   │   ├── Dashboard.jsx      # User dashboard
│   │   ├── Commands.jsx       # Command submission
│   │   ├── History.jsx        # Command history
│   │   ├── AdminDashboard.jsx # Admin overview
│   │   ├── AdminRules.jsx     # Rule management
│   │   ├── AdminUsers.jsx     # User management
│   │   └── AdminLogs.jsx      # Audit logs
│   ├── services/              # API services
│   │   └── api.js             # Axios configuration & API calls
│   ├── App.jsx                # Main app component
│   ├── index.js               # Entry point
│   └── index.css              # Global styles
├── .env.example               # Environment template
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind configuration
└── README.md                  # This file
```

## API Endpoints

The frontend connects to the following backend endpoints:

- `POST /api/auth/me` - Verify API key / Get current user
- `POST /api/commands/submit` - Submit a new command
- `GET /api/commands/history` - Get command history
- `GET /api/rules` - Get validation rules (Admin)
- `POST /api/rules` - Create validation rule (Admin)
- `DELETE /api/rules/:id` - Delete validation rule (Admin)
- `GET /api/users` - Get all users (Admin)
- `POST /api/users` - Create user (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)
- `POST /api/users/:id/credits` - Add credits (Admin)
- `GET /api/logs` - Get audit logs (Admin)

## Usage Guide

### Login
1. Navigate to the login page
2. Enter your API key (provided by administrator)
3. Click "Sign In"

### Submit Commands
1. Go to "Submit Command" from the navigation
2. Enter your command in the text area
3. Click "Submit Command"
4. Monitor the status in the Recent Commands table

### View History
1. Navigate to "History"
2. Use search and filters to find specific commands
3. View command results and execution details

### Admin Operations

#### Create Users
1. Go to Admin → Users
2. Click "Create New User"
3. Enter username, initial credits, and admin status
4. The API key will be generated automatically

#### Manage Rules
1. Go to Admin → Rules
2. Click "Add New Rule"
3. Enter regex pattern and description
4. Pattern will be validated before saving

#### Monitor Activity
1. Go to Admin → Logs
2. View all system activity
3. Filter by type or search for specific actions

## Customization

### Styling
- Modify `tailwind.config.js` to customize colors and theme
- Update `src/index.css` for global styles
- Component styles use Tailwind utility classes

### API Configuration
- Update `src/services/api.js` to modify API endpoints
- Add new API methods as needed
- Customize request/response interceptors

## Troubleshooting

### Installation Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Issues
```bash
# Check for errors
npm run build

# If postcss/tailwind errors occur
npm install -D tailwindcss@latest postcss@latest autoprefixer@latest
```

### API Connection Issues
- Verify backend server is running
- Check `.env` file has correct API URL
- Ensure CORS is configured on backend
- Check browser console for error messages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Create a new branch for features
2. Follow existing code style
3. Test thoroughly before committing
4. Update documentation as needed

## License

This project is part of the Command Gateway system.

## Support

For issues or questions, contact your system administrator.
