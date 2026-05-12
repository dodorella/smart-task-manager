package taskmanager;

import java.util.Scanner;
public class Main {
    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);
        TaskManager manager = new TaskManager();

        boolean running = true;

        while (running) {

            System.out.println("\n=== SMART TASK MANAGER ===");
            System.out.println("1. Task hinzufügen");
            System.out.println("2. Tasks anzeigen");
            System.out.println("3. Task erledigen");
            System.out.println("4. Beenden");
            System.out.print("Auswahl: ");

            int choice = scanner.nextInt();
            scanner.nextLine();

            switch (choice) {

                case 1:
                    System.out.print("Task Name: ");
                    String title = scanner.nextLine();
                    manager.addTask(title);
                    break;

                case 2:
                    manager.showTasks();
                    break;

                case 3:
                    manager.showTasks();
                    System.out.print("Welche Task Nummer? ");
                    int index = scanner.nextInt();
                    manager.completeTask(index);
                    break;

                case 4:
                    running = false;
                    System.out.println("Programm beendet.");
                    break;

                default:
                    System.out.println("Ungültige Eingabe!");
            }
        }

        scanner.close();
    }
}
