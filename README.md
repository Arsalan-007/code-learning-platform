# Code Learning Platform

An interactive in-browser coding platform built with React and Node.js. Write, run, and validate code directly in the browser across Python, Java, and C++ — with structured challenges, hints, and instant verdict feedback.

This project is a full rebuild of my first-ever project (a basic CodeMirror + compilex compiler), now rebuilt with a modern stack, Monaco Editor (the same editor that powers VS Code), and a complete learning experience around it.

## What It Does

**Code Editor** — Monaco Editor with full syntax highlighting, bracket matching, and font ligatures for Python, Java, and C++. Each language has its own starter template that loads automatically when you switch.

**Coding Challenges** — 5 structured exercises ranging from Easy to Medium difficulty:
1. Hello World
2. FizzBuzz
3. Fibonacci Sequence
4. Reverse a String
5. Check Prime

Each challenge includes a problem description, input/output examples, and a hints system.

**Hints System** — Hidden by default to encourage independent problem solving. Click "Show Hints" to reveal collapsible hint cards, each containing a relevant code snippet and a plain-English explanation of the concept.

**Verdict System** — After running your code, the platform automatically validates your output against expected results:
- Challenges without input (1–3) compile and compare output directly
- Challenges with input (4–5) run multiple hidden test cases automatically
- A green **"✓ Accepted — All test cases passed!"** banner slides in on success
- A red **"✗ Wrong Answer"** banner appears on failure, showing which test case failed and what was expected vs received

**Stop Button** — Cancel a running execution at any time with the Stop button, which replaces the Run button while code is executing.

**stdin Support** — A dedicated input panel passes stdin to the compiler, enabling challenges that require reading user input (e.g. Reverse a String, Check Prime).

## Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Tailwind CSS, Monaco Editor, Framer Motion, Vite |
| Backend | Node.js, Express, compilex |
| Compilers | Python, Java JDK, G++ (MinGW-W64) |

## Run Locally

### Prerequisites
Make sure you have the following installed and available on your PATH:
- Python 3
- Java JDK
- G++ (MinGW-W64 recommended on Windows)

### Backend
```bash
cd backend
npm install
node server.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Select a challenge, read the description, optionally check the hints, write your solution, and click **Run Code** to compile, execute, and validate.

## Preview

![Code Learning Platform](./Card%20code-learning-platform.png)
