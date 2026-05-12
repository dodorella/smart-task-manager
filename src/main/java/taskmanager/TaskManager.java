package taskmanager;

import java.util.ArrayList;

public class TaskManager {
    private ArrayList<Task> tasks = new ArrayList<>();

    public void addTask(String title) {
        tasks.add(new Task(title));
        System.out.println("Task hinzugefügt!");
    }

    public void showTasks() {

        if (tasks.isEmpty()) {
            System.out.println("Keine Tasks vorhanden.");
            return;
        }

        for (int i = 0; i < tasks.size(); i++) {
            System.out.println(i + ". " + tasks.get(i));
        }
    }

    public void completeTask(int index) {

        if (index >= 0 && index < tasks.size()) {
            tasks.get(index).completeTask();
            System.out.println("Task erledigt!");
        } else {
            System.out.println("Ungültige Nummer!");
        }
    }
}
