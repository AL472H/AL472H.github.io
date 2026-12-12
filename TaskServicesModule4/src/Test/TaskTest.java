/************
 * Amethyst Long
 * Cs 320
 * Module 4
 *************/

package Test;
import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

import Module4.Task;


public class TaskTest {
	//Tests for correct element
	@Test
	void testTask() { 
		Task task = new Task("taskID", "Code Module 4","testing module 4 code");
		assertTrue(task.getTaskID().equals("taskID"));
		assertTrue(task.getTaskName().equals("Code Module 4"));
		assertTrue(task.getTaskDescription().equals("testing module 4 code"));
					
	}

	//test for exception if id length is over 10 characters
	@Test
	void test_taskID_Too_Long () {
		Assertions.assertThrows(IllegalArgumentException.class, () -> {
		new Task ("ThisTaskIDisTooLong", "Code Module 4", "testing module 4 code"); 
			});
	}
			
		
	//test for exception if task id is null
	@Test
	void test_taskID_null () {
		Assertions.assertThrows(IllegalArgumentException.class, () -> {
			new Task (null, "Code Module 4", "testing module 4 code"); 
		});

	}
		
	//test for exception if task name over 20 characters
	@Test
	void test_taskName_Too_Long() {
		Assertions.assertThrows(IllegalArgumentException.class, () -> {
			new Task ("taskID", "thistasknameisover20characters", "testing module 4 code"); 
		});

	}
		
	//tests for exception if task name is null
	@Test
	void test_taskName_null () {
		Assertions.assertThrows(IllegalArgumentException.class, () -> {
			new Task ("taskID", null, "testing module 4 code"); 
		});

	}
		
	//tests for exception if task description is over 50 characters
	@Test
	void test_taskDescription_Too_Long () {
		Assertions.assertThrows(IllegalArgumentException.class, () -> {
				new Task ("taskID", "Code Module 4", "thisdescriptionneedstobeover50charactersforanexception"); 
		});

	}
		
	//tests for an exception if task description is null
	@Test
	void test_taskDescription_null () {
		Assertions.assertThrows(IllegalArgumentException.class, () -> {
			new Task ("taskID","Code Module 4", null); 
		});

	}
}


