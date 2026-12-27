package reteach17;

import static com.google.common.truth.Truth.assertThat;

import org.junit.jupiter.api.Test;

public class ArrayShiftTest {

    @Test
    public void insertAtFrontMiddleAndEnd() {
        int[] a = {1, 2, 4, 0, 0, 0};
        ArrayShift.insertAt(a, 3, 2, 3);
        assertThat(a).isEqualTo(new int[] {1, 2, 3, 4, 0, 0});
        ArrayShift.insertAt(a, 4, 0, 9);
        assertThat(a).isEqualTo(new int[] {9, 1, 2, 3, 4, 0});
        ArrayShift.insertAt(a, 5, 5, 7);
        assertThat(a).isEqualTo(new int[] {9, 1, 2, 3, 4, 7});
    }

    @Test
    public void insertIntoAnEmptyList() {
        int[] a = {0, 0};
        ArrayShift.insertAt(a, 0, 0, 5);
        assertThat(a).isEqualTo(new int[] {5, 0});
    }

    @Test
    public void removeAtFrontMiddleAndEnd() {
        int[] a = {5, 6, 7, 8, 0};
        assertThat(ArrayShift.removeAt(a, 4, 1)).isEqualTo(6);
        assertThat(a).isEqualTo(new int[] {5, 7, 8, 0, 0});
        assertThat(ArrayShift.removeAt(a, 3, 2)).isEqualTo(8);
        assertThat(a).isEqualTo(new int[] {5, 7, 0, 0, 0});
        assertThat(ArrayShift.removeAt(a, 2, 0)).isEqualTo(5);
        assertThat(ArrayShift.removeAt(a, 1, 0)).isEqualTo(7);
        assertThat(a).isEqualTo(new int[] {0, 0, 0, 0, 0});
    }

    @Test
    public void removeFromAFullArray() {
        int[] a = {1, 2, 3};
        assertThat(ArrayShift.removeAt(a, 3, 0)).isEqualTo(1);
        assertThat(a).isEqualTo(new int[] {2, 3, 0});
    }

    @Test
    public void frontToBackRotatesOnlyTheList() {
        int[] a = {5, 6, 7, 0, 0};
        ArrayShift.frontToBack(a, 3);
        assertThat(a).isEqualTo(new int[] {6, 7, 5, 0, 0});
        int[] one = {4, 0};
        ArrayShift.frontToBack(one, 1);
        assertThat(one).isEqualTo(new int[] {4, 0});
        int[] none = {0, 0};
        ArrayShift.frontToBack(none, 0);
        assertThat(none).isEqualTo(new int[] {0, 0});
        ArrayShift.frontToBack(new int[0], 0);
    }
}
