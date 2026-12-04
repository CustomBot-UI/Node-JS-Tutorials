# Node.js Tutorials

A collection of beginner-friendly Node.js examples covering JavaScript basics,
modules, file-system operations, synchronous and asynchronous code, and a simple
Express HTTP server.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm, which is included with Node.js

## Project Structure

```text
01_Basics/
├── 01_hello.js
├── 02_math.js
├── 03_file.js
├── 04_contacts.txt
├── 05_Nodejs_Working.js
└── package.json

02_Http Server/
├── 01_index.js
├── log.txt
└── package.json
```

## Getting Started

Clone the repository and enter the project directory:

```bash
git clone <repository-url>
cd Node-JS-Tutorials
```

### Basics

Run an example from the repository root:

```bash
node "01_Basics/01_hello.js"
```

You can also run the remaining examples:

```bash
node "01_Basics/03_file.js"
node "01_Basics/05_Nodejs_Working.js"
```

> Run file-based examples from the `01_Basics` directory so their relative file
> paths resolve correctly:
>
> ```bash
> cd "01_Basics"
> node 05_Nodejs_Working.js
> ```

## Topics Covered

### 1. Hello World and Math Modules

[`01_hello.js`](/workspaces/Node-JS-Tutorials/01_Basics/01_hello.js) imports
functions from [`02_math.js`](/workspaces/Node-JS-Tutorials/01_Basics/02_math.js)
and demonstrates Node.js CommonJS modules with `require` and `module.exports`.

### 2. File-System Operations

[`03_file.js`](/workspaces/Node-JS-Tutorials/01_Basics/03_file.js) demonstrates
common `fs` module operations, including creating, reading, appending, copying,
deleting, and checking files.

### 3. Synchronous and Asynchronous Calls

[`05_Nodejs_Working.js`](/workspaces/Node-JS-Tutorials/01_Basics/05_Nodejs_Working.js)
compares blocking file reads with non-blocking callbacks.

### 4. Express HTTP Server

The server example uses Express and listens on port `8000`.

```bash
cd "02_Http Server"
npm install
npm start
```

Open these URLs in a browser:

- <http://localhost:8000/>
- <http://localhost:8000/about>
- <http://localhost:8000/about?name=John&age=25>

To stop the server, press `Ctrl+C`.

## Example Scripts

| Location | Command | Description |
| --- | --- | --- |
| `01_Basics` | `node 01_hello.js` | Demonstrates modules and functions |
| `01_Basics` | `node 03_file.js` | Demonstrates file-system operations |
| `01_Basics` | `node 05_Nodejs_Working.js` | Compares sync and async file reads |
| `02_Http Server` | `npm start` | Starts the Express server |

## Contributing

Contributions are welcome. Feel free to open an issue or submit a pull request
with improvements or additional Node.js examples.