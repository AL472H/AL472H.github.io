/************
 * Amethyst Long
 * Cs 320
 * Module 4
 *************/
package Test;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

//imports the classes to test
import Module4.Task; 
import Module4.TaskService;

class TaskServiceTest {
	
	@BeforeEach
	void setUp() {
		TaskService.taskList.clear();// clears the taskList before each test so they don't influence other tests
	}

		
	//checks if a new task can be added
	@Test
	void test_add_Task() {
		Task task1 = new Task ("0101", "Amethyst's Task", "Code module 4 check");
		Task task2 = new Task ("230", "cs230Task", "TaskID to be Deleted");
		TaskService.addTask(task1);
		TaskService.addTask(task2);
		assertNotNull(task1); //checks that task1 has the information and isn't null
		assertNotNull(task2);//checks that task2 has the information and isn't null
	}
		
	//checks for an id that already exists and returns exception if it does
	@Test
	void test_Duplicate_Task_ID() {
		Task task1 = new Task("1111","duplicatetask1","description for duplicate1");
		Task task2 = new Task("1111","duplicatetask2","description for duplicate2");
			
		TaskService.addTask(task1);
			
			
		Exception exception = assertThrows(IllegalArgumentException.class, () -> {
		TaskService.addTask(task2);
		});
		assertEquals("This Task ID already exists" , exception.getMessage());
		}
	
	//checks if an task can successfully be deleted
	@Test
	void test_Delete_Task() {
		Task task = new Task ("525", "TaskDeletion", "TaskToDelete");
		TaskService.addTask(task);
		assertFalse(TaskService.taskList.isEmpty());
		
		TaskService.deleteTask("525");
		assertTrue(TaskService.taskList.isEmpty());
	}
	
	
	//checks if ID that doesn't exist will be "deleted"
	@Test
	void test_Delete_Nonexistant_Id() {
		IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
			TaskService.deleteTask("230");
		});
		
		assertEquals("Invalid task Id or Task Id not found", exception.getMessage()); //checks that message is sent
	}
	
	//test if an invalid id tries to update the task name and if exception is thrown
	@Test
	void Test_invalidID_for_Name_update () {
		IllegalArgumentException exception =  assertThrows(IllegalArgumentException.class, () -> {
			TaskService.updateTaskName("228", "InvalidId");
		});
		assertEquals("task id invalid", exception.getMessage());
	}
	
	

	//checks if task name can be updated
	@Test
	void test_Update_TaskName() {
		Task task = new Task("123320","NameToChange ", "Description");//adds task to test name change
		TaskService.addTask(task);
		
		TaskService.updateTaskName("123320", "NameChanged");
		assertFalse(TaskService.taskList.isEmpty()); //checks that the list isn't empty
		assertEquals("NameChanged", TaskService.taskList.get(TaskService.taskList.indexOf(task)).getTaskName());
	}
	
	//test if an invalid id tries to update the task description and if exception is thrown
		@Test
		void Test_invalidID_for_Description_update () {
			IllegalArgumentException exception =  assertThrows(IllegalArgumentException.class, () -> {
				TaskService.updateTaskDescription("2282", "InvalidIdDescription");
			});
			assertEquals("task id invalid", exception.getMessage());
		}
		
	//checks if task description can be updated
	@Test
	void test_Update_TaskDescription() {
		Task task = new Task ("2026", "ChangeDescription", "DescriptionToChange");
		TaskService.addTask(task);
		
		TaskService.updateTaskDescription("2026", "DescriptionChanged");
		assertFalse(TaskService.taskList.isEmpty()); //checks that the list isn't empty
		assertEquals("DescriptionChanged", TaskService.taskList.get(TaskService.taskList.indexOf(task)).getTaskDescription());
		
	}
	

}
	



