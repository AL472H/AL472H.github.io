/************
 * Amethyst Long
 * Cs 320
 * Module 4
 *************/

package Module4;

//list of variables
public class Task {
private final String taskID; //holds task id, final makes it not updatable
private String taskName;    // holds name of the task
private String taskDescription;  //holds the description of the task


//checks variables for requirements and returns exceptions
public Task(String taskID, String taskName, String taskDescription) {
	if(taskID == null || taskID.length()>10) { //checks if it is null or longer than 10 characters if so returns exception
		throw new IllegalArgumentException("Invalid Id. Id must be shorter than or equal to 10 characters and not null");
	}
	if(taskName == null || taskName.length()>20) {//checks if it is null or longer than 20 characters if so returns exception
		throw new IllegalArgumentException("Invalid task name. Task name must be shorter than or equal to 20 characters and not null");
	}
	if(taskDescription == null || taskDescription.length()>50) {//checks if it is null or longer than 50 characters if so returns exception
		throw new IllegalArgumentException("Invalid task description. Task description must be shorter than or equal to 50 characters and not null");
	}
	
	this.taskID = taskID;
	this.setTaskName(taskName);
	this.setTaskDescription(taskDescription);
}


//getter for taskID
public String getTaskID() {
	return taskID;
}

//getter for taskName
public String getTaskName() {
	return taskName;
}

//setter for taskName
public void setTaskName(String taskName) {
	this.taskName = taskName;
}

//getter for taskDescription
public String getTaskDescription() {
	return taskDescription;
}

//setter for taskDescription
public void setTaskDescription(String taskDescription) {
	this.taskDescription = taskDescription;
}


}

