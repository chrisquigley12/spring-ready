package day08;

import static com.google.common.truth.Truth.assertThat;

import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.Test;

public class FindTheBugTest {

    @Test
    public void averageKeepsTheFraction() {
        assertThat(FindTheBug.average(new int[] {1, 2})).isWithin(1e-9).of(1.5);
        assertThat(FindTheBug.average(new int[] {-1, 0, 0, 0})).isWithin(1e-9).of(-0.25);
    }

    @Test
    public void averageOfOneValue() {
        assertThat(FindTheBug.average(new int[] {7})).isWithin(1e-9).of(7.0);
    }

    @Test
    public void indexOfSmallestFindsThePosition() {
        assertThat(FindTheBug.indexOfSmallest(new int[] {5, 3, 8})).isEqualTo(1);
        assertThat(FindTheBug.indexOfSmallest(new int[] {5, 3, 8, 2})).isEqualTo(3);
        assertThat(FindTheBug.indexOfSmallest(new int[] {-4, -1, -2})).isEqualTo(0);
    }

    @Test
    public void indexOfSmallestPicksTheFirstTie() {
        assertThat(FindTheBug.indexOfSmallest(new int[] {6, 2, 2})).isEqualTo(1);
        assertThat(FindTheBug.indexOfSmallest(new int[] {9})).isEqualTo(0);
    }

    @Test
    public void removeNegativesRemovesSeparateOnes() {
        List<Integer> list = new ArrayList<>(List.of(-1, 4, -6, 0));
        FindTheBug.removeNegatives(list);
        assertThat(list).containsExactly(4, 0).inOrder();
    }

    @Test
    public void removeNegativesRemovesNeighbors() {
        List<Integer> list = new ArrayList<>(List.of(3, -1, -2, 5));
        FindTheBug.removeNegatives(list);
        assertThat(list).containsExactly(3, 5).inOrder();
    }

    @Test
    public void removeNegativesCanEmptyTheList() {
        List<Integer> list = new ArrayList<>(List.of(-1, -2, -3));
        FindTheBug.removeNegatives(list);
        assertThat(list).isEmpty();
    }
}
