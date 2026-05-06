import React from "react";

class TaskList extends React.Component {
  static tasks = [
    { id: 1, text: "Learn React class components" },
    { id: 2, text: "Build task list without state" },
    { id: 3, text: "Style the app nicely" },
  ];

  constructor(props) {
    super(props);
    this.inputRef = React.createRef();
    this.formRef = React.createRef();
  }

  handleAdd = (e) => {
    e.preventDefault();
    const text = this.inputRef.current.value.trim();
    if (text) {
      TaskList.tasks.push({ id: Date.now(), text });
      this.inputRef.current.value = "";
      this.forceUpdate();
    }
  };

  handleDelete = (id) => {
    TaskList.tasks = TaskList.tasks.filter((task) => task.id !== id);
    this.forceUpdate();
  };

  render() {
    return (
      <div className="task-list">
        <h1>Task List</h1>
        <form ref={this.formRef} onSubmit={this.handleAdd} className="add-form">
          <input
            ref={this.inputRef}
            type="text"
            placeholder="Enter new task..."
            className="task-input"
          />
          <button type="submit" className="add-button">
            Add Task
          </button>
        </form>
        <ul className="tasks">
          {TaskList.tasks.map((task) => (
            <li key={task.id} className="task-item">
              <span className="task-text">{task.text}</span>
              <button
                onClick={() => this.handleDelete(task.id)}
                className="delete-button"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default TaskList;
