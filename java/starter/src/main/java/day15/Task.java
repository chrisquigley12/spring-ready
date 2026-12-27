package day15;

import java.util.Comparator;
import java.util.List;

/** Day 15: one thing to do. Tasks can be put in order. */
public class Task implements Comparable<Task> {

    public final String name;
    public final int dueDay;
    public final int minutes;

    public Task(String name, int dueDay, int minutes) {
        this.name = name;
        this.dueDay = dueDay;
        this.minutes = minutes;
    }

    /** Earlier due days come first. On the same day, longer tasks come first. */
    @Override
    public int compareTo(Task other) {
        throw new UnsupportedOperationException("TODO: compareTo");
    }

    /** Orders tasks by name, ignoring upper and lower case. */
    public static class NameOrder implements Comparator<Task> {
        @Override
        public int compare(Task a, Task b) {
            throw new UnsupportedOperationException("TODO: compare");
        }
    }

    /** Returns the first task in natural order, or null if tasks is empty. Doesn't change the list. */
    public static Task nextTask(List<Task> tasks) {
        throw new UnsupportedOperationException("TODO: nextTask");
    }
}
