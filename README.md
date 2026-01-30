# Login & Employee Management System

A simple web application for user authentication and employee management built with HTML, CSS, and JavaScript.

## Features

- **User Registration**: New users can register with username and password
- **User Login**: Authentication system with admin and regular user access
- **Employee Management**: Add, view, and manage employee records
- **Data Persistence**: Uses localStorage to maintain data across sessions

## Demo

🔗 **Live Demo**: [Login App on GitHub Pages](https://akshitsalwan.github.io/login-app/)

## Login Credentials

### Admin Access
- **Username**: admin
- **Password**: admin123

### Regular Users
Register new users through the registration page or use any previously registered credentials.

## Project Structure

```
├── login.html          # Login page
├── register.html       # User registration page
├── home.html           # Employee management dashboard
├── index.css           # Shared styles for login/register
├── home.css            # Styles for dashboard
├── login.js            # Login functionality
├── register.js         # Registration functionality
└── home.js             # Employee management functionality
```

## How to Use

1. **Registration**: Visit `register.html` to create a new account
2. **Login**: Use `login.html` with your credentials or admin credentials
3. **Dashboard**: After login, access the employee management system
4. **Employee Management**: Add employee details, view records in table format

## Local Development

1. Clone this repository
2. Start a local server (e.g., `python3 -m http.server 8000`)
3. Open `http://localhost:8000/login.html` in your browser

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- localStorage for data persistence