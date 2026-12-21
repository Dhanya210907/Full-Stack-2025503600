# LAB 1: Study of Full Stack Development Frameworks

### Technologies: Node.js | Express.js | Angular | React.js | MongoDB

---

## 1. AIM

To study and understand the frameworks and technologies used in full stack web development, including Node.js, Express.js, Angular, React.js and MongoDB. To install and configure the development environment on macOS, execute basic programs and establish connectivity between frontend, backend and database.

---

## 2. OBJECTIVES

- Study the purpose and features of Node.js.
- Understand Express.js for backend development.
- Study Angular and React.js for frontend development.
- Understand MongoDB as a NoSQL database.
- Install and configure all required development tools on macOS.
- Execute basic programs using the respective technologies.
- Establish connectivity between frontend, backend and database.
- Develop a simple Student Registration Application.

---

## 3. TECHNOLOGIES USED

| Technology | Category             | Purpose                          |
| ---------- | -------------------- | -------------------------------- |
| JavaScript | Programming Language | Frontend and backend programming |
| TypeScript | Programming Language | Angular development              |
| HTML       | Markup Language      | Webpage structure                |
| CSS        | Styling Language     | Webpage design                   |
| JSON       | Data Format          | Data exchange                    |
| Node.js    | Runtime Environment  | Executes JavaScript              |
| Express.js | Backend Framework    | Creates servers and APIs         |
| Angular    | Frontend Framework   | Builds web applications          |
| React.js   | Frontend Library     | Creates user interfaces          |
| MongoDB    | NoSQL Database       | Stores application data          |
| Mongoose   | ODM Library          | Connects Node.js with MongoDB    |
| npm        | Package Manager      | Installs dependencies            |
| Vite       | Build Tool           | React development environment    |

---

# 4. DEVELOPMENT ENVIRONMENT SETUP (macOS)

### 4.1 Install Visual Studio Code

Download Visual Studio Code:

[https://code.visualstudio.com/](https://code.visualstudio.com/)

Installation:

1. Download the macOS version.
2. Select the correct architecture (Apple Silicon or Intel).
3. Open the downloaded ZIP file.
4. Move Visual Studio Code into Applications.
5. Launch the application.

To enable the `code` command:

1. Open VS Code.
2. Press `Command + Shift + P`.
3. Search for `Shell Command: Install 'code' command in PATH`.
4. Select the command.
5. Restart Terminal.

Verify:

```bash
code --version
```

### 4.2 Install Node.js and npm

Download Node.js LTS:

[https://nodejs.org/](https://nodejs.org/)

Installation:

1. Download the macOS `.pkg` installer.
2. Open the downloaded package.
3. Follow the installation instructions.
4. Open Terminal.

Verify installation:

```bash
node -v
npm -v
```

Both commands should display their installed versions.

### 4.3 Create the Lab Directory

Open Terminal and execute:

```bash
mkdir -p ~/FullStackLab
cd ~/FullStackLab
```

Open the directory in VS Code:

```bash
code .
```

---

# 5. NODE.JS

## 5.1 Introduction

Node.js is an open-source, cross-platform JavaScript runtime environment that allows JavaScript to execute outside a web browser.

### Purpose

- Executes JavaScript on the server side.
- Handles client requests.
- Creates backend applications.
- Communicates with databases.
- Supports real-time applications.

### Features

- Asynchronous programming.
- Non-blocking I/O.
- Event-driven architecture.
- Cross-platform support.
- V8 JavaScript engine.

## 5.2 First Node.js Program

Create a file named `app.js`.

```javascript
console.log("Hello, Node.js!");
console.log("Welcome to Full Stack Development");
```

Execute:

```bash
node app.js
```

### Expected Output

```text
Hello, Node.js!
Welcome to Full Stack Development
```

## 5.3 Important Node.js Commands

| Command                    | Purpose                       |
| -------------------------- | ----------------------------- |
| `node -v`                  | Checks Node.js version        |
| `npm -v`                   | Checks npm version            |
| `npm init -y`              | Initializes a Node.js project |
| `node app.js`              | Executes JavaScript file      |
| `npm install package-name` | Installs a package            |

---

# 6. EXPRESS.JS

## 6.1 Introduction

Express.js is a lightweight web application framework built on Node.js. It simplifies the development of web servers and REST APIs.

### Purpose

- Creates web servers.
- Handles HTTP requests and responses.
- Defines application routes.
- Supports middleware.
- Connects frontend applications with backend services.

### Features

- Simple routing.
- Middleware support.
- REST API development.
- HTTP request handling.
- Database integration.

## 6.2 Create an Express Project

Navigate to the main lab directory:

```bash
cd ~/FullStackLab
```

Create the project:

```bash
mkdir express-project
cd express-project
```

Initialize npm:

```bash
npm init -y
```

Install Express:

```bash
npm install express
```

## 6.3 Create the Express Server

Create a file named `server.js`.

```javascript
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send("Welcome to Express.js");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

## 6.4 Execute the Program

```bash
node server.js
```

### Expected Terminal Output

```text
Server running on port 3000
```

Open the browser:

[http://localhost:3000](http://localhost:3000)

### Expected Browser Output

```text
Welcome to Express.js
```

### Important Express Commands

| Command               | Purpose             |
| --------------------- | ------------------- |
| `npm init -y`         | Initializes project |
| `npm install express` | Installs Express    |
| `node server.js`      | Starts the server   |
| `Ctrl + C`            | Stops the server    |

---

# 7. ANGULAR

## 7.1 Introduction

Angular is an open-source frontend web application framework developed and maintained by Google. It is used to create dynamic and interactive web applications.

### Purpose

- Develops frontend applications.
- Creates reusable components.
- Supports data binding.
- Handles routing and navigation.
- Connects frontend applications with backend APIs.

### Features

- Component-based architecture.
- Two-way data binding.
- Dependency injection.
- Routing.
- TypeScript support.
- Form validation.

## 7.2 Install Angular CLI

On macOS, you can use `npx` to avoid global npm permission problems.

Create an Angular project:

```bash
cd ~/FullStackLab
```

```bash
npx @angular/cli@latest new my-angular-app
```

Select CSS as the stylesheet format and use the default options for the remaining prompts.

Enter the project:

```bash
cd my-angular-app
```

## 7.3 Run Angular

```bash
npx ng serve --open
```

Open:

[http://localhost:4200](http://localhost:4200)

## 7.4 Angular Component Program

Open the main component file, usually `src/app/app.ts` in recent Angular projects.

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h1>Welcome to Angular</h1>
    <p>My First Angular Application</p>
  `
})

export class AppComponent {
}
```

### Expected Output

```text
Welcome to Angular
My First Angular Application
```

### Important Angular Commands

| Command                                      | Purpose                          |
| -------------------------------------------- | -------------------------------- |
| `npx @angular/cli@latest new my-angular-app` | Creates Angular project          |
| `npx ng serve`                               | Starts Angular server            |
| `npx ng serve --open`                        | Starts Angular and opens browser |
| `npx ng version`                             | Displays Angular version         |

---

# 8. REACT.JS

## 8.1 Introduction

React.js is an open-source JavaScript library developed by Meta. It is used to create interactive and reusable user interfaces.

### Purpose

- Develops frontend applications.
- Creates reusable UI components.
- Updates webpage content dynamically.
- Connects frontend with backend APIs.
- Builds single-page applications.

### Features

- Component-based architecture.
- Virtual DOM.
- Reusable components.
- JSX syntax.
- One-way data flow.
- Hooks.

## 8.2 Create a React Project Using Vite

Navigate to the lab directory:

```bash
cd ~/FullStackLab
```

Create the React application:

```bash
npm create vite@latest my-react-app -- --template react
```

Select JavaScript and ESLint if prompted.

Enter the project:

```bash
cd my-react-app
```

Install dependencies:

```bash
npm install
```

## 8.3 React Component Program

Open:

`my-react-app/src/App.jsx`

Replace the existing code:

```jsx
function App() {
  return (
    <div>
      <h1>Welcome to React.js</h1>
      <p>My First React Application</p>
    </div>
  );
}

export default App;
```

## 8.4 Execute React

```bash
npm run dev
```

Open the local URL displayed in Terminal, usually:

[http://localhost:5173](http://localhost:5173)

### Expected Output

```text
Welcome to React.js
My First React Application
```

### Important React Commands

| Command                                                   | Purpose                   |
| --------------------------------------------------------- | ------------------------- |
| `npm create vite@latest my-react-app -- --template react` | Creates React project     |
| `npm install`                                             | Installs dependencies     |
| `npm run dev`                                             | Starts development server |
| `npm run build`                                           | Creates production build  |

---

# 9. MONGODB

## 9.1 Introduction

MongoDB is an open-source NoSQL document-oriented database used to store and manage application data.

Unlike relational databases, MongoDB stores information in flexible BSON documents.

### Purpose

- Stores application information.
- Manages user records.
- Stores registration details.
- Retrieves and updates information.
- Supports scalable applications.

### Features

- NoSQL database.
- Document-oriented storage.
- Flexible schema.
- High scalability.
- Indexing support.
- Aggregation framework.

## 9.2 Check macOS Architecture

Open Terminal:

```bash
uname -m
```

Possible outputs:

| Output   | Architecture  |
| -------- | ------------- |
| `arm64`  | Apple Silicon |
| `x86_64` | Intel         |

## 9.3 Install Homebrew

Check whether Homebrew is installed:

```bash
brew -v
```

If it is not installed, visit:

[https://brew.sh/](https://brew.sh/)

Follow the official installation instructions.

## 9.4 Install MongoDB Community Server 9.0

First, trust the official MongoDB Homebrew repository if Homebrew reports that the tap is untrusted:

```bash
brew trust mongodb/brew
```

Add the MongoDB repository:

```bash
brew tap mongodb/brew
```

Update Homebrew:

```bash
brew update
```

Install MongoDB Community Server:

```bash
brew install mongodb-community@9.0
```

**Note:** The MongoDB Homebrew formula and version availability may change. If version 9.0 is unavailable, check the official MongoDB installation documentation.

## 9.5 Start MongoDB

Start the MongoDB service:

```bash
brew services start mongodb-community@9.0
```

Check service status:

```bash
brew services list
```

Check the installed version:

```bash
mongod --version
```

## 9.6 Install MongoDB Shell

Install MongoDB Shell:

```bash
brew install mongosh
```

Verify:

```bash
mongosh --version
```

Connect to MongoDB:

```bash
mongosh
```

## 9.7 MongoDB Shell Commands

Display databases:

```javascript
show dbs
```

Create or select a database:

```javascript
use StudentDB
```

Create a collection:

```javascript
db.createCollection("Students")
```

Insert a document:

```javascript
db.Students.insertOne({
    name: "Dhanya",
    department: "CSE",
    year: 2
})
```

Display documents:

```javascript
db.Students.find()
```

Display collections:

```javascript
show collections
```

---

# 10. MONGODB COMPASS

## 10.1 Introduction

MongoDB Compass is a graphical user interface used to manage MongoDB databases, collections and documents.

## 10.2 Installation

Download MongoDB Compass:

[https://www.mongodb.com/products/tools/compass](https://www.mongodb.com/products/tools/compass)

Steps:

1. Download the macOS DMG package.
2. Open the downloaded DMG file.
3. Drag MongoDB Compass into Applications.
4. Open MongoDB Compass.

## 10.3 Establish Database Connection

Enter the connection string:

```text
mongodb://localhost:27017
```

Click **Save & Connect**.

## 10.4 Create Database

Database Name:

```text
StudentDB
```

Collection Name:

```text
Students
```

Click Create Database.

## 10.5 Insert a Student Document

Open:

`StudentDB → Students → Add Data → Insert Document`

Insert:

```json
{
    "name": "Dhanya",
    "department": "CSE",
    "year": 2,
    "college": "MIT"
}
```

Click Insert.

The student record is now stored in MongoDB.

---

# 11. FULL STACK CONNECTIVITY

## 11.1 Introduction

Full stack development involves connecting frontend, backend and database components to develop a complete web application.

For this experiment, the MERN stack is used.

### MERN Architecture

```text
             USER
               |
               |
          REACT.JS
          FRONTEND
               |
               |
          HTTP REQUEST
               |
               |
          EXPRESS.JS
          BACKEND
               |
               |
           NODE.JS
       RUNTIME ENVIRONMENT
               |
               |
           MONGOOSE
         ODM LIBRARY
               |
               |
           MONGODB
            DATABASE
```

### Working Process

1. User enters information in the React frontend.
2. React sends an HTTP request to Express.
3. Express handles the request.
4. Node.js executes the backend logic.
5. Mongoose communicates with MongoDB.
6. MongoDB stores the student details.
7. Express returns a response.
8. React displays the response.

---

# 12. BACKEND IMPLEMENTATION

## 12.1 Create the Backend Project

Open a new Terminal window:

```bash
cd ~/FullStackLab
```

Create the backend folder:

```bash
mkdir student-backend
cd student-backend
```

Initialize the project:

```bash
npm init -y
```

Install dependencies:

```bash
npm install express mongoose cors
```

## 12.2 Create server.js

Create a file named `server.js`.

```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/StudentDB')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    department: String,
    year: Number
});

// Student Model
const Student = mongoose.model('Student', studentSchema);

// Register Student API
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);

        await student.save();

        res.json({
            message: 'Student Registered Successfully'
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Start Server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

## 12.3 Execute Backend

```bash
node server.js
```

Expected output:

```text
MongoDB Connected
Server running on port 3000
```

Keep this Terminal window open.

---

# 13. FRONTEND IMPLEMENTATION

## 13.1 Create React Frontend

Open another Terminal window:

```bash
cd ~/FullStackLab
```

Create the frontend:

```bash
npm create vite@latest student-frontend -- --template react
```

Enter the project:

```bash
cd student-frontend
```

Install dependencies:

```bash
npm install
```

## 13.2 Create the Registration Interface

Open:

`student-frontend/src/App.jsx`

Replace the existing program:

```jsx
function App() {

  async function registerStudent() {

    try {

      const response = await fetch(
        'http://localhost:3000/students',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            name: 'Dhanya',
            department: 'CSE',
            year: 2
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      alert(data.message);

    } catch (error) {

      console.log(error);
      alert(error.message);

    }
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>

      <h1>Student Registration</h1>

      <p>React + Express + MongoDB</p>

      <button onClick={registerStudent}>
        Register Student
      </button>

    </div>
  );
}

export default App;
```

## 13.3 Execute Frontend

```bash
npm run dev
```

Open the local URL displayed in Terminal, usually:

[http://localhost:5173](http://localhost:5173)

Click the **Register Student** button.

Expected message:

```text
Student Registered Successfully
```

---

# 14. VERIFY DATABASE CONNECTIVITY

Open MongoDB Compass.

Navigate to:

```text
StudentDB
    |
    └── students
```

Refresh the collection.

Expected document:

```json
{
    "_id": "ObjectId(...)",
    "name": "Dhanya",
    "department": "CSE",
    "year": 2
}
```

The `_id` field is generated automatically by MongoDB.

The student record is now stored successfully.

---

# 15. PROJECT DIRECTORY STRUCTURE

The final lab directory can be organized as follows:

```text
FullStackLab/
│
├── app.js
│
├── express-project/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── node_modules/
│
├── my-angular-app/
│   ├── src/
│   ├── angular.json
│   └── package.json
│
└── my-react-app/
    ├── src/
    │   └── App.jsx
    ├── package.json
    └── node_modules/
```

**Note:** `node_modules` folders contain installed dependencies. They should generally not be uploaded to GitHub. The `package.json` and `package-lock.json` files are sufficient to reinstall dependencies.

---

# 16. IMPORTANT COMMANDS SUMMARY

| Command                                     | Purpose                   |
| ------------------------------------------- | ------------------------- |
| `node -v`                                   | Check Node.js version     |
| `npm -v`                                    | Check npm version         |
| `pwd`                                       | Display current directory |
| `ls`                                        | List files                |
| `cd foldername`                             | Navigate into folder      |
| `mkdir foldername`                          | Create directory          |
| `code .`                                    | Open VS Code              |
| `node app.js`                               | Execute JavaScript        |
| `npm init -y`                               | Initialize project        |
| `npm install express`                       | Install Express           |
| `node server.js`                            | Start backend             |
| `npm run dev`                               | Start React               |
| `npx ng serve`                              | Start Angular             |
| `mongosh`                                   | Open MongoDB Shell        |
| `show dbs`                                  | Display databases         |
| `show collections`                          | Display collections       |
| `brew services list`                        | Check Homebrew services   |
| `brew services start mongodb-community@9.0` | Start MongoDB             |
| `brew services stop mongodb-community@9.0`  | Stop MongoDB              |

---

# 17. IMPORTANT PORT NUMBERS

| Application  |  Port |
| ------------ | ----: |
| React + Vite |  5173 |
| Angular      |  4200 |
| Express.js   |  3000 |
| MongoDB      | 27017 |

---

# 18. TROUBLESHOOTING

### Problem 1: Node.js command not found

Check installation:

```bash
node -v
```

If unavailable, reinstall Node.js from:

[https://nodejs.org/](https://nodejs.org/)

### Problem 2: npm EACCES permission error

Avoid changing system-wide permissions unnecessarily.

Use `npx` for Angular:

```bash
npx @angular/cli@latest new my-angular-app
```

### Problem 3: Cannot find module

Make sure you are inside the correct project folder.

Check:

```bash
pwd
ls
```

Install dependencies:

```bash
npm install
```

### Problem 4: MongoDB connection refused

Check MongoDB service:

```bash
brew services list
```

Start MongoDB:

```bash
brew services start mongodb-community@9.0
```

### Problem 5: Port already in use

Check whether another application is already using the port.

For port 3000:

```bash
lsof -i :3000
```

Stop the previous server using `Control + C` in its Terminal window if appropriate.

---

# 19. RESULT

Thus, the frameworks and technologies Node.js, Express.js, Angular, React.js and MongoDB were studied. Their installation procedures, features, purposes and development environments were understood. Basic programs were executed, and frontend, backend and database connectivity was implemented using React.js, Node.js, Express.js and MongoDB.
