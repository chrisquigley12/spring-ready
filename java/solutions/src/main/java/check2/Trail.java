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
            if (a.rating != b.rating) {
                return Double.compare(b.rating, a.rating);
            }
            if (a.km != b.km) {
                return Double.compare(a.km, b.km);
            }
            return a.name.compareTo(b.name);
        }
    }

    /** Returns the first trail according to order, among those at most maxKm long, or null if there are none. */
    public static Trail pick(List<Trail> trails, double maxKm, Comparator<Trail> order) {
        Trail best = null;
        for (Trail trail : trails) {
            if (trail.km <= maxKm) {
                if (best == null || order.compare(trail, best) < 0) {
                    best = trail;
                }
            }
        }
        return best;
    }
}
