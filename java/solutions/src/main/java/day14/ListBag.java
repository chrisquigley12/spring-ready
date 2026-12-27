package day14;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

/** Day 14: a bag that keeps every item in a list. */
public class ListBag<T> implements Bag<T> {

    private List<T> items = new ArrayList<>();

    @Override
    public void add(T x) {
        items.add(x);
    }

    /** Objects.equals(a, b) is safe when a or b is null. */
    @Override
    public int count(T x) {
        int total = 0;
        for (T item : items) {
            if (Objects.equals(item, x)) {
                total += 1;
            }
        }
        return total;
    }

    @Override
    public int size() {
        return items.size();
    }
}
