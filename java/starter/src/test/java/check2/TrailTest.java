package check2;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import org.junit.jupiter.api.Test;

public class TrailTest {

    private static final Trail CREEK = new Trail("Creek", 5.0, 4.5);
    private static final Trail RIDGE = new Trail("Ridge", 12.0, 4.8);
    private static final Trail LAKE = new Trail("Lake", 3.0, 4.5);
    private static final Trail DUNE = new Trail("Dune", 3.0, 4.5);
    private static final Trail LOT = new Trail("Lot", 1.0, 4.2);

    /** A different order: names from Z to A. */
    private static class ReverseName implements Comparator<Trail> {
        @Override
        public int compare(Trail a, Trail b) {
            return b.name.compareTo(a.name);
        }
    }

    @Test
    public void higherRatingGoesFirst() {
        Comparator<Trail> c = new Trail.BestFirst();
        assertThat(c.compare(RIDGE, CREEK)).isLessThan(0);
        assertThat(c.compare(CREEK, RIDGE)).isGreaterThan(0);
        assertWithMessage("4.5 and 4.2 are close, but they are not a tie").that(c.compare(CREEK, LOT)).isLessThan(0);
    }

    @Test
    public void tiesGoToTheShorterThenTheName() {
        Comparator<Trail> c = new Trail.BestFirst();
        assertThat(c.compare(LAKE, CREEK)).isLessThan(0);
        assertThat(c.compare(DUNE, LAKE)).isLessThan(0);
        assertThat(c.compare(LAKE, new Trail("Lake", 3.0, 4.5))).isEqualTo(0);
    }

    @Test
    public void sortsAWholeList() {
        List<Trail> trails = new ArrayList<>(List.of(LOT, CREEK, LAKE, RIDGE, DUNE));
        trails.sort(new Trail.BestFirst());
        assertThat(trails).containsExactly(RIDGE, DUNE, LAKE, CREEK, LOT).inOrder();
    }

    @Test
    public void pickRespectsTheLimit() {
        List<Trail> trails = List.of(LOT, CREEK, LAKE, RIDGE);
        assertThat(Trail.pick(trails, 20, new Trail.BestFirst())).isSameInstanceAs(RIDGE);
        assertWithMessage("a trail of exactly maxKm is allowed")
                .that(Trail.pick(trails, 12, new Trail.BestFirst())).isSameInstanceAs(RIDGE);
        assertThat(Trail.pick(trails, 11.9, new Trail.BestFirst())).isSameInstanceAs(LAKE);
        assertThat(Trail.pick(trails, 1, new Trail.BestFirst())).isSameInstanceAs(LOT);
    }

    @Test
    public void pickReturnsNullWhenNothingFits() {
        assertThat(Trail.pick(List.of(), 10, new Trail.BestFirst())).isNull();
        assertThat(Trail.pick(List.of(RIDGE, CREEK), 2, new Trail.BestFirst())).isNull();
    }

    @Test
    public void pickUsesTheOrderItIsGiven() {
        assertThat(Trail.pick(List.of(CREEK, RIDGE, LAKE), 20, new ReverseName())).isSameInstanceAs(RIDGE);
        assertThat(Trail.pick(List.of(CREEK, RIDGE, LAKE), 5, new ReverseName())).isSameInstanceAs(LAKE);
    }
}
