package day04;

import java.util.ArrayList;
import java.util.List;

/** Day 4: a named playlist that remembers each song's title and length in seconds. */
public class Playlist {
    private String name;
    private List<String> titles;
    private List<Integer> lengths;

    /** Creates a playlist with this name and no songs. */
    public Playlist(String name) {
        this.name = name;
        this.titles = new ArrayList<>();
        this.lengths = new ArrayList<>();
    }

    /** Returns the name of this playlist. */
    public String name() {
        return name;
    }

    /** Adds one song to the end of this playlist. */
    public void add(String title, int seconds) {
        titles.add(title);
        lengths.add(seconds);
    }

    /** Returns how many songs are in this playlist. */
    public int songCount() {
        return titles.size();
    }

    /** Returns the total length of all the songs, in seconds. */
    public int totalSeconds() {
        int total = 0;
        for (int seconds : lengths) {
            total += seconds;
        }
        return total;
    }

    /** Returns the title of the longest song. The earlier song wins a tie. Returns null if there are no songs. */
    public String longestTitle() {
        String best = null;
        int bestLength = -1;
        for (int i = 0; i < titles.size(); i += 1) {
            if (lengths.get(i) > bestLength) {
                best = titles.get(i);
                bestLength = lengths.get(i);
            }
        }
        return best;
    }

    /** Returns whichever playlist has more total seconds, or a if they are equal. */
    public static Playlist longer(Playlist a, Playlist b) {
        if (b.totalSeconds() > a.totalSeconds()) {
            return b;
        }
        return a;
    }
}
