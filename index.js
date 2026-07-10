
#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'tasks.json');

function loadTasks() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(data);
}

function saveTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf8');
}

function addTask(taskDescription) {
  const tasks = loadTasks();
  tasks.push({ id: tasks.length + 1, description: taskDescription, completed: false });
  saveTasks(tasks);
  console.log(`Tarefa adicionada: "${taskDescription}"`);
}

function listTasks() {
  const tasks = loadTasks();
  if (tasks.length === 0) {
    console.log('Nenhuma tarefa pendente.');
    return;
  }
  console.log('Suas Tarefas:');
  tasks.forEach(task => {
    const status = task.completed ? '[X]' : '[ ]';
    console.log(`${status} ${task.id}. ${task.description}`);
  });
}

function completeTask(id) {
  const tasks = loadTasks();
  const taskIndex = tasks.findIndex(task => task.id === parseInt(id));
  if (taskIndex > -1) {
    tasks[taskIndex].completed = true;
    saveTasks(tasks);
    console.log(`Tarefa ${id} marcada como concluída.`);
  } else {
    console.log(`Tarefa com ID ${id} não encontrada.`);
  }
}

function displayHelp() {
  console.log(`
Uso: todo <comando>

Comandos:
  add <tarefa>    Adiciona uma nova tarefa
  list            Lista todas as tarefas
  done <id>       Marca uma tarefa como concluída
  help            Exibe esta mensagem de ajuda
`);
}

const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case 'add':
    const taskDescription = args.slice(1).join(' ');
    if (taskDescription) {
      addTask(taskDescription);
    } else {
      console.log('Por favor, forneça uma descrição para a tarefa.');
    }
    break;
  case 'list':
    listTasks();
    break;
  case 'done':
    const taskId = args[1];
    if (taskId) {
      completeTask(taskId);
    } else {
      console.log('Por favor, forneça o ID da tarefa a ser concluída.');
    }
    break;
  case 'help':
  default:
    displayHelp();
    break;
}
