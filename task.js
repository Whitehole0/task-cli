import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "task.json");

function loadTask() {
  if (!fs.existsSync(filePath)) {
    return [];
  }
  const data = fs.readFileSync(filePath, "utf-8");
  const parsed = JSON.parse(data);
  return Array.isArray(parsed) ? parsed : [];
}

function saveTask(task) {
  fs.writeFileSync(filePath, JSON.stringify(task, null, 2));
}

const tasks = loadTask();

const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case "add": {
    const taskText = args.slice(1).join(" ");
    const newTaks = {
      id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
      text: taskText,
      status: "todo",
      createdAt: new Date().toISOString(),
      updateAt: null,
    };

    tasks.push(newTaks);
    saveTask(tasks);

    console.log(`Task added : ${taskText} and its ID ${newTaks.id}`);
  }

  case "list": {
    const filter = args[1];
    let filterTasks = tasks;
    console.log(filter);
    if (filter) {
      filterTasks = tasks.filter((t) => t.status === filter);
    }
    if (tasks.length === 0) {
      console.log("There is no Task");
      break;
    }

    filterTasks.forEach((task) => {
      const status = task.done ? "[✓]" : "[ ]";
      console.log(`${status} ${task.id}. ${task.text}`);
    });
    break;
  }

  case "mark-done": {
    const id = parseInt(args[1]);
    const task = tasks.find((t) => t.id === id);

    if (!task) {
      console.log("No task found");
      break;
    }

    task.status = "done";
    task.updateAt = new Date().toISOString();
    saveTask(tasks);
    console.log("The task is done");
    console.log(task);
    break;
  }
  case "mark-in-progress": {
    const id = parseInt(args[1]);
    const task = tasks.find((t) => t.id === id);

    if (!task) {
      console.log("No task found");
      break;
    }

    task.status = "in-progress";
    task.updateAt = new Date().toISOString();
    saveTask(tasks);
    console.log("the task is in-progress");
    console.log(task);
    break;
  }
  case "update": {
    const id = parseInt(args[1]);
    const taskText = args.slice(2).join(" ");

    const taskIndex = tasks.findIndex((t) => t.id === id);

    if (taskIndex === -1) {
      console.log("No task found");
      break;
    }

    ((tasks[taskIndex] = {
      ...tasks[taskIndex],
      text: taskText,
      updateAt: new Date().toISOString(),
    }),
      saveTask(tasks));
    break;
  }

  case "delete": {
    const id = parseInt(args[1]);
    const task = tasks.find((t) => t.id === id);

    if (!task) {
      console.log("No task found");
      break;
    }

    const updateTask = tasks.filter((t) => t.id !== id);

    console.log(updateTask);
    saveTask(updateTask);
  }
}
