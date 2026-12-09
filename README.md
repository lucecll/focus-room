# Focus Room ⏳

**A cozy little space to focus, plan, and make progress.**

Focus Room is a minimalist desktop productivity application designed to help you stay focused and organize your daily tasks.

Inspired by quiet libraries, warm reading corners, and the simplicity of pen and paper, Focus Room brings together a focus timer and a daily planner in a calm, distraction-free environment.

Built with React, TypeScript, and Tauri.

## ✨ Features

### ⏳ Focus Timer

- 25-minute focus sessions by default
- Customizable session duration
- Start, pause, and reset controls
- Minimalist countdown interface

### 📝 Daily Planner

- Create and organize daily tasks
- Assign priorities: high, medium, or low
- Mark tasks as completed
- Delete tasks
- Browse previous daily task lists
- Automatic local storage persistence

### 🕯️ Thoughtful Design

- Cozy navy blue and cream color palette
- Minimalist, distraction-free interface
- Notebook-inspired task management
- Native macOS desktop experience

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React | User interface |
| TypeScript | Type-safe development |
| Vite | Frontend tooling |
| Tauri | Desktop application framework |
| Rust | Native application backend |
| CSS | Styling |

## 🚀 Getting Started

### Prerequisites

Before getting started, make sure you have:

- Node.js
- Yarn
- Rust and Cargo
- Xcode Command Line Tools (macOS)

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd focus-room
```

Install dependencies:

```bash
yarn install
```

### Development

Start the desktop application in development mode:

```bash
yarn tauri dev
```

### Production Build

Build the macOS application:

```bash
yarn tauri build
```

Once the build is complete, the application can be found in:

```text
src-tauri/target/release/bundle/macos/
```

Move `Focus Room.app` to your Applications folder to install it.

## 💾 Data Storage

Focus Room stores your daily tasks locally using the browser's `localStorage` API within the desktop application.

Your tasks are preserved between sessions without requiring an account or an internet connection.

No cloud synchronization is currently implemented.


## 📄 License

This project is intended for personal use.

---

*Find your focus, one quiet moment at a time.*
