# Todo CLI

A simple command-line interface (CLI) for managing your daily tasks.

## Features

- Add new tasks
- List all tasks
- Mark tasks as completed

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/andrefejao28-lab/todo-cli.git
   cd todo-cli
   ```
2. Install dependencies (if any, though this project is dependency-free):
   ```bash
   npm install
   ```
3. Make the script executable:
   ```bash
   chmod +x index.js
   ```

## Usage

To add a new task:
```bash
./index.js add "Buy groceries"
```

To list all tasks:
```bash
./index.js list
```

To mark a task as completed (replace `<id>` with the task number):
```bash
./index.js done <id>
```

For help:
```bash
./index.js help
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
