class TaskNode {
  constructor(task) {
    this.task = task; // Instance of Task
    this.left = null;
    this.right = null;
  }
}

class TaskBST {
  #root = null;

  addTask(newTask) {
    const newNode = new TaskNode(newTask);
    if (!this.#root) {
      this.#root = newNode;
      return newTask;
    }
    return this.#insertNode(this.#root, newNode);
  }

  #insertNode(current, newNode) {
    const newID = newNode.task.getTaskID();
    const currentID = current.task.getTaskID();

    if (newID === currentID) {
      throw new Error('This Task ID already exists');
    }

    if (newID < currentID) {
      if (!current.left) {
        current.left = newNode;
        return newNode.task;
      }
      return this.#insertNode(current.left, newNode);
    } else {
      if (!current.right) {
        current.right = newNode;
        return newNode.task;
      }
      return this.#insertNode(current.right, newNode);
    }
  }

  findTask(taskID, current = this.#root) {
    if (!current) return null;
    const currentID = current.task.getTaskID();

    if (taskID === currentID) return current.task;
    if (taskID < currentID) return this.findTask(taskID, current.left);
    return this.findTask(taskID, current.right);
  }

  // Ordered prefix search (prunes subtrees outside the prefix range)
  searchByPrefix(prefix, current = this.#root, result = []) {
    if (!current || !prefix) return result;
    const currentID = current.task.getTaskID();

    if (prefix <= currentID) {
      this.searchByPrefix(prefix, current.left, result);
    }

    if (currentID.startsWith(prefix)) {
      result.push(current.task.toJSON());
    }

    if (currentID.startsWith(prefix) || prefix > currentID) {
      this.searchByPrefix(prefix, current.right, result);
    }

    return result;
  }

  updateTask(taskID, taskName, taskDescription) {
    const task = this.findTask(taskID);
    if (!task) {
      throw new Error('task id invalid');
    }

    if (taskName !== undefined) {
      task.setTaskName(taskName);
    }
    if (taskDescription !== undefined) {
      task.setTaskDescription(taskDescription);
    }
    return task;
  }

  deleteTask(taskID) {
    let removed = false;
    this.#root = this.#deleteNode(this.#root, taskID, () => {
      removed = true;
    });

    if (!removed) {
      throw new Error('Invalid task Id or Task Id not found');
    }
  }

  #deleteNode(current, taskID, onDeleted) {
    if (!current) return null;
    const currentID = current.task.getTaskID();

    if (taskID < currentID) {
      current.left = this.#deleteNode(current.left, taskID, onDeleted);
      return current;
    } else if (taskID > currentID) {
      current.right = this.#deleteNode(current.right, taskID, onDeleted);
      return current;
    } else {
      onDeleted();
      // Case 1: Leaf node
      if (!current.left && !current.right) return null;
      // Case 2: One child
      if (!current.left) return current.right;
      if (!current.right) return current.left;
      // Case 3: Two children (replace with in-order successor)
      let successor = current.right;
      while (successor.left) {
        successor = successor.left;
      }
      current.task = successor.task;
      current.right = this.#deleteNode(
        current.right,
        successor.task.getTaskID(),
        () => {}
      );
      return current;
    }
  }

  // In-order traversal returns tasks sorted ascending by taskID
  getAllTasks(current = this.#root, result = []) {
    if (!current) return result;
    this.getAllTasks(current.left, result);
    result.push(current.task.toJSON());
    this.getAllTasks(current.right, result);
    return result;
  }

  // Recursive height & node metrics to evaluate O(log n) balance vs. O(n) skew
  getTreeMetrics() {
    const getHeight = (node) => {
      if (!node) return 0;
      return 1 + Math.max(getHeight(node.left), getHeight(node.right));
    };
    const totalNodes = this.getAllTasks().length;
    const height = getHeight(this.#root);
    return { totalNodes, height };
  }
}

module.exports = new TaskBST();


