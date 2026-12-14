# LAB 1: Study of Full Stack Development Frameworks

**Experiment:** Study of Node.js, Express.js, Angular, React.js and MongoDB.

---

## 1. AIM

To study the frameworks and technologies used in full stack web development, understand their purposes, features, installation procedures and development environments, and establish connectivity between frontend, backend and database.

## 2. OBJECTIVES

- To understand Node.js and its applications.
- To study Express.js for backend development.
- To understand Angular and React.js for frontend development.
- To study MongoDB as a NoSQL database.
- To install and configure the required development tools.
- To establish communication between frontend, backend and database.
- To implement a simple Student Registration Application.

## 3. SOFTWARE REQUIREMENTS

| S.No | Software / Technology | Purpose                |
| ---- | --------------------- | ---------------------- |
| 1    | Visual Studio Code    | Code editor            |
| 2    | Node.js               | JavaScript runtime     |
| 3    | npm                   | Package management     |
| 4    | Express.js            | Backend framework      |
| 5    | Angular               | Frontend framework     |
| 6    | React.js              | Frontend library       |
| 7    | Vite                  | React development tool |
| 8    | MongoDB               | NoSQL database         |
| 9    | MongoDB Compass       | Database GUI           |
| 10   | Mongoose              | MongoDB connectivity   |
| 11   | Google Chrome         | Application testing    |

## 4. THEORY

### 4.1 Node.js

Node.js is an open-source, cross-platform JavaScript runtime environment that allows JavaScript to execute outside a web browser.

**Purpose:**

- Executes JavaScript on the server side.
- Handles client requests.
- Creates backend applications.
- Communicates with databases.
- Supports real-time applications.

**Features:**

- Asynchronous programming.
- Non-blocking I/O.
- Event-driven architecture.
- Cross-platform support.
- V8 JavaScript engine.

**Installation:**

Download Node.js from [https://nodejs.org/](https://nodejs.org/)

Verify installation:

```bash
node -v
npm -v
```

**Sample Program:**

Create `app.js`.

```javascript
console.log("Hello, Node.js!");
```

Execute:

```bash
node app.js
```

**Output:**

```text
Hello, Node.js!
```

### 4.2 Express.js

Express.js is a lightweight web application framework built on Node.js. It is used to develop web servers and REST APIs.

**Purpose:**

- Creates web servers.
- Handles HTTP requests and responses.
- Defines application routes.
- Supports middleware.
- Connects frontend applications with backend services.

**Installation:**

```bash
mkdir express-project
cd express-project
npm init -y
npm install express
```

**Sample Program:**

Create `server.js`.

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

Execute:

```bash
node server.js
```

Open [http://localhost:3000](http://localhost:3000)

**Output:**

```text
Welcome to Express.js
```

### 4.3 Angular

Angular is an open-source frontend web application framework developed and maintained by Google. It is used to develop dynamic and interactive web applications.

**Purpose:**

- Develops frontend applications.
- Creates reusable components.
- Supports data binding.
- Handles routing and navigation.
- Connects frontend applications to backend APIs.

**Features:**

- Component-based architecture.
- Two-way data binding.
- Dependency injection.
- Routing.
- TypeScript support.
- Form validation.

**Installation:**

```bash
npm install -g @angular/cli
```

Create a project:

```bash
ng new my-angular-app
cd my-angular-app
ng serve --open
```

Open [http://localhost:4200](http://localhost:4200)

**Sample Component:**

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

**Output:**

```text
Welcome to Angular
My First Angular Application
```

### 4.4 React.js

React.js is an open-source JavaScript library developed by Meta. It is used to create interactive and reusable user interfaces.

**Purpose:**

- Develops frontend applications.
- Creates reusable UI components.
- Updates webpage content dynamically.
- Connects frontend with backend APIs.
- Builds single-page applications.

**Features:**

- Component-based architecture.
- Virtual DOM.
- Reusable components.
- JSX syntax.
- One-way data flow.
- Hooks.

**Installation:**

Create a React project using Vite:

```bash
npm create vite@latest my-react-app -- --template react
```

Navigate into the project:

```bash
cd my-react-app
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually [http://localhost:5173](http://localhost:5173)

**Sample Program:**

Open `src/App.jsx`.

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

**Output:**

```text
Welcome to React.js
My First React Application
```

### 4.5 MongoDB

MongoDB is an open-source NoSQL document-oriented database used to store and manage application data.

It stores data in flexible BSON documents rather than traditional relational tables.

**Purpose:**

- Stores application information.
- Manages user records.
- Stores registration details.
- Retrieves and updates information.
- Supports scalable applications.

**Features:**

- NoSQL database.
- Document-oriented storage.
- Flexible schema.
- High scalability.
- Indexing support.
- Aggregation framework.

**Installation:**

1. Download MongoDB Community Server from [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Install MongoDB.
3. Download MongoDB Compass from [https://www.mongodb.com/products/tools/compass](https://www.mongodb.com/products/tools/compass)
4. Open MongoDB Compass.
5. Enter the connection string:

```text
mongodb://localhost:27017
```

6. Click Connect.
7. Create a database named `StudentDB`.
8. Create a collection named `Students`.

**Sample MongoDB Document:**

```json
{
  "name": "Dhanya",
  "department": "CSE",
  "year": 2,
  "college": "MIT"
}
```

## 5. FRONTEND, BACKEND AND DATABASE CONNECTIVITY

### 5.1 Architecture

A full stack application consists of three major layers:

| Layer    | Technology           | Function                  |
| -------- | -------------------- | ------------------------- |
| Frontend | React / Angular      | User interface            |
| Backend  | Node.js + Express.js | Server and business logic |
| Database | MongoDB              | Data storage              |

**Working Process:**

1. User enters information in the frontend.
2. Frontend sends an HTTP request to the backend.
3. Node.js executes the backend application.
4. Express.js handles the API request.
5. Mongoose communicates with MongoDB.
6. MongoDB stores or retrieves information.
7. Backend sends the response to frontend.
8. Frontend displays the result.

### 5.2 Backend Development

Create an Express project:

```bash
mkdir express-project
cd express-project
npm init -y
```

Install the required packages:

```bash
npm install express mongoose cors
```

Create `server.js`.

```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(
    'mongodb://127.0.0.1:27017/StudentDB'
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    department: String,
    year: Number
});

// Student Model
const Student = mongoose.model(
    'Student',
    studentSchema
);

// Register Student API
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);

        await student.save();

        res.json({
            message: "Student Registered Successfully"
        });

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

Run the backend:

```bash
node server.js
```

**Expected Output:**

```text
MongoDB Connected
Server running on port 3000
```

### 5.3 Frontend Development

Create a React project:

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
```

Open `src/App.jsx`.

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

      alert(data.message);

    } catch (error) {
      console.log(error);
      alert("Unable to connect to backend!");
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

Run the frontend:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### 5.4 Database Verification

1. Open MongoDB Compass.
2. Connect to `mongodb://localhost:27017`.
3. Open `StudentDB`.
4. Open the `students` collection.
5. Click Refresh.
6. Verify the inserted student record.

**Expected Document:**

```json
{
  "_id": "ObjectId(...)",
  "name": "Dhanya",
  "department": "CSE",
  "year": 2
}
```

##
