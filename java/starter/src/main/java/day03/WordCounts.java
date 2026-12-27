package day03;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** Day 3: maps from words to numbers and from numbers to counts. */
public class WordCounts {

    /**
     * Returns a map from each word length to how many words have that length.
     * For ["to", "be", "or", "not"] the map is {2=3, 3=1}. Lengths nobody has are left out.
     */
    public static Map<Integer, Integer> countByLength(List<String> words) {
        throw new UnsupportedOperationException("TODO: countByLength");
    }

    /**
     * Returns a map from each word to the position where it first appears.
     * For ["go", "bears", "go"] the map is {go=0, bears=1}.
     */
    public static Map<String, Integer> firstPositions(List<String> words) {
        throw new UnsupportedOperationException("TODO: firstPositions");
    }

    /** Returns a key with the largest value. If there is a tie, any of the tied keys is fine. Returns null for an empty map. */
    public static String keyWithLargestValue(Map<String, Integer> counts) {
        throw new UnsupportedOperationException("TODO: keyWithLargestValue");
    }
}
