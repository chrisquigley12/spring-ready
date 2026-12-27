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
        Map<Integer, Integer> counts = new HashMap<>();
        for (String word : words) {
            int length = word.length();
            if (counts.containsKey(length)) {
                counts.put(length, counts.get(length) + 1);
            } else {
                counts.put(length, 1);
            }
        }
        return counts;
    }

    /**
     * Returns a map from each word to the position where it first appears.
     * For ["go", "bears", "go"] the map is {go=0, bears=1}.
     */
    public static Map<String, Integer> firstPositions(List<String> words) {
        Map<String, Integer> positions = new HashMap<>();
        for (int i = 0; i < words.size(); i += 1) {
            String word = words.get(i);
            if (!positions.containsKey(word)) {
                positions.put(word, i);
            }
        }
        return positions;
    }

    /** Returns a key with the largest value. If there is a tie, any of the tied keys is fine. Returns null for an empty map. */
    public static String keyWithLargestValue(Map<String, Integer> counts) {
        String best = null;
        for (String key : counts.keySet()) {
            if (best == null || counts.get(key) > counts.get(best)) {
                best = key;
            }
        }
        return best;
    }
}
