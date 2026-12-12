/************
 * Amethyst Long
 * Cs 320
 * Module 4
 *************/

package Module4;

import java.util.ArrayList;
public class TaskService {
	

	//stores tasks
	public static ArrayList<Task> taskList = new ArrayList<Task>();
	
	//checks for unique id and throws exception if it exists or adds new task if it doesn't
	public static void addTask(Task newTask) {
		for(Task t: taskList) {
			if(t.getTaskID().equals(newTask.getTaskID())) {
				throw new IllegalArgumentException("This Task ID already exists");
			}
		}
		taskList.add(newTask);
	}
	

//Deletes tasks based on Id number and throws an exception if Id number cannot be found
public static void deleteTask(String taskID) {
	boolean removed = taskList.removeIf( t -> t.getTaskID().equals(taskID));
		if(!removed) { //checks if it isn't removed then throws an exception 
			throw new IllegalArgumentException("Invalid task Id or Task Id not found");
		}
}

//updates task names by id number
public static void updateTaskName (String taskID, String taskName) {
	for(Task t : taskList) {
		if(t.getTaskID().equals(taskID)) {
			t.setTaskName(taskName);
			return;
		}
	}
	throw new IllegalArgumentException("task id invalid");
}


//updates task descriptions by id number
public static void updateTaskDescription(String taskID, String taskDescription) {
	for(Task t : taskList) {
		if(t.getTaskID().equals(taskID)) {
			t.setTaskDescription(taskDescription);
			return;
		}
	}
	throw new IllegalArgumentException("task id invalid");
	
}

}
