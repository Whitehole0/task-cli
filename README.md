# Task Tracker CLI

A small command-line task tracker written in Node.js. Tasks are saved in `task.json` next to `task.js`, so they persist between runs.

Project roadmap: [Task Tracker CLI](https://roadmap.sh/projects/task-tracker)

## Requirements

- Node.js 18 or newer

No packages need to be installed.

## Usage

Run commands from the project directory:

```sh
node task.js <command> [arguments]
```

### Add a task

```sh
node task.js add Buy groceries
```

The remaining words are joined into the task description. The command prints the new task ID.

### List tasks

```sh
node task.js list
```

Filter by status with `todo`, `in-progress`, or `done`:

```sh
node task.js list todo
node task.js list in-progress
node task.js list done
```

### Change a task's status

Use the ID shown when listing or creating a task:

```sh
node task.js mark-in-progress 1
node task.js mark-done 1
```

### Edit or delete a task

```sh
node task.js update 1 Buy groceries and coffee
node task.js delete 1
```

## Data and behavior

- Tasks have an integer ID, description, status, creation time, and last-update time.
- Status begins as `todo`; the status commands change it to `in-progress` or `done`.
- Task data is stored as JSON in `task.json` beside the script. Keep this file to preserve your tasks; deleting it resets the list.
- If a command refers to an ID that does not exist, the CLI reports that no task was found.
