package day04;

import java.util.ArrayList;
import java.util.List;

/** Day 4: a named playlist that remembers each song's title and length in seconds. */
public class Playlist {
    // Declare your instance variables here.

    /** Creates a playlist with this name and no songs. */
    public Playlist(String name) {
        throw new UnsupportedOperationException("TODO: Playlist constructor");
    }

    /** Returns the name of this playlist. */
    public String name() {
        throw new UnsupportedOperationException("TODO: name");
    }

    /** Adds one song to the end of this playlist. */
    public void add(String title, int seconds) {
        throw new UnsupportedOperationException("TODO: add");
    }

    /** Returns how many songs are in this playlist. */
    public int songCount() {
        throw new UnsupportedOperationException("TODO: songCount");
    }

    /** Returns the total length of all the songs, in seconds. */
    public int totalSeconds() {
        throw new UnsupportedOperationException("TODO: totalSeconds");
    }

    /** Returns the title of the longest song. The earlier song wins a tie. Returns null if there are no songs. */
    public String longestTitle() {
        throw new UnsupportedOperationException("TODO: longestTitle");
    }

    /** Returns whichever playlist has more total seconds, or a if they are equal. */
    public static Playlist longer(Playlist a, Playlist b) {
        throw new UnsupportedOperationException("TODO: longer");
    }
}
