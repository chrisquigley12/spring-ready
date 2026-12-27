package check2;

import java.util.Comparator;
import java.util.List;

/** Checkpoint 2: a hiking trail, and ways to choose one. */
public class Trail {

    public final String name;
    public final double km;
    public final double rating;

    public Trail(String name, double km, double rating) {
        this.name = name;
        this.km = km;
        this.rating = rating;
    }

    @Override
    public String toString() {
        return name;
    }

    /** Higher ratings first, then shorter trails, then names from A to Z. */
    public static class BestFirst implements Comparator<Trail> {
        @Override
        public int compare(Trail a, Trail b) {
            throw new UnsupportedOperationException("TODO: compare");
        }
    }

    /** Returns the first trail according to order, among those at most maxKm long, or null if there are none. */
    public static Trail pick(List<Trail> trails, double maxKm, Comparator<Trail> order) {
        throw new UnsupportedOperationException("TODO: pick");
    }
}
