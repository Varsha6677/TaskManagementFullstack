BACKEND:           ASP.NET Core 8.0 | Entity Framework Core 8 | SQL Server
FRONTEND:          React 18 | Vite 5 | JavaScript ES6+ | Functional Components
AUTHENTICATION:    JWT Bearer Tokens | ASP.NET Identity
DATABASE:          SQL Server (LocalDB) | Code-First Migrations


Folder Structure

 
TaskManagementFullstack/                  # MONOREPO (Single Git Repo)
├── backend/                             # ASP.NET Core 8 Web API
│   ├── Controllers/
│   │   ├── AuthController.cs           # POST /api/auth/register
│   │   └── TasksController.cs          # CRUD /api/tasks/*
│   ├── Data/
│   │   └── ApplicationDbContext.cs     # EF Core DbContext
│   ├── Models/
│   │   ├── ApplicationUser.cs          # Extended IdentityUser
│   │   └── TaskItem.cs                 # Task entity
│   ├── Services/
│   │   └── TokenService.cs             # JWT Generation
│   ├── Program.cs                      # CORS + Swagger + JWT Middleware
│   └── appsettings.json                # ConnectionString + JWT Config
├── frontend/                            # React 18 + Vite SPA
│   ├── public/
│   ├── src/
│   │   ├── Components/                 # Feature Components
│   │   │   ├── Header.jsx             # Navigation + User Info
│   │   │   ├── LoginForm.jsx          # Registration Form
│   │   │   ├── TaskForm.jsx           # Create Task Form
│   │   │   ├── TaskItem.jsx           # Single Task (Update/Delete)
│   │   │   └── TaskList.jsx           # Tasks Grid
│   │   └── App.jsx                    # Root Component + State Management
│   ├── vite.config.js                 # API Proxy Configuration
│   └── package.json                   # React 18 + Vite 5 Dependencies
├── .gitignore                          # node_modules + bin/obj excluded
├── README.md                           # This file!
└── TaskManagementFullstack.sln         # Visual Studio Solution (Optional)
