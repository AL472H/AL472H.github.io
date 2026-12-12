const TASK_CONSTRAINTS = Object.freeze({
  ID_MAX_LENGTH: 10,
  NAME_MAX_LENGTH: 20,
  DESC_MAX_LENGTH: 50,
});

class Task {
  #taskID;
  #taskName;
  #taskDescription;

  constructor(taskID, taskName, taskDescription) {
    if (
      !taskID ||
      typeof taskID !== 'string' ||
      taskID.trim().length === 0 ||
      taskID.trim().length > TASK_CONSTRAINTS.ID_MAX_LENGTH
    ) {
      throw new Error(
        `Invalid Id. Id must be shorter than or equal to ${TASK_CONSTRAINTS.ID_MAX_LENGTH} characters and not null`
      );
    }

    this.#taskID = taskID.trim();
    this.setTaskName(taskName);
    this.setTaskDescription(taskDescription);
  }

  getTaskID() {
    return this.#taskID;
  }

  getTaskName() {
    return this.#taskName;
  }

  setTaskName(taskName) {
    if (
      !taskName ||
      typeof taskName !== 'string' ||
      taskName.trim().length === 0 ||
      taskName.trim().length > TASK_CONSTRAINTS.NAME_MAX_LENGTH
    ) {
      throw new Error(
        `Invalid task name. Task name must be shorter than or equal to ${TASK_CONSTRAINTS.NAME_MAX_LENGTH} characters and not null`
      );
    }
    this.#taskName = taskName.trim();
  }

  getTaskDescription() {
    return this.#taskDescription;
  }

  setTaskDescription(taskDescription) {
    if (
      !taskDescription ||
      typeof taskDescription !== 'string' ||
      taskDescription.trim().length === 0 ||
      taskDescription.trim().length > TASK_CONSTRAINTS.DESC_MAX_LENGTH
    ) {
      throw new Error(
        `Invalid task description. Task description must be shorter than or equal to ${TASK_CONSTRAINTS.DESC_MAX_LENGTH} characters and not null`
      );
    }
    this.#taskDescription = taskDescription.trim();
  }

  toJSON() {
    return {
      taskID: this.#taskID,
      taskName: this.#taskName,
      taskDescription: this.#taskDescription,
    };
  }
}

module.exports = { Task, TASK_CONSTRAINTS };

