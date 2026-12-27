---
id: playlist-class
title: Write a Playlist class
area: cs61b
type: write
topic: classes
pattern: write a class
difficulty: 2
minutes: 25
day: 4
runner: java
javaFile: day04/Playlist.java
javaTest: day04/PlaylistTest.java
---
## Prompt

Write the class in `day04/Playlist.java`. A playlist has a name and remembers each song's title and length in seconds. You choose the instance variables.

```java
Playlist p = new Playlist("Focus");
p.add("Lanterns", 145);
p.add("Slow Rain", 200);
int total = p.totalSeconds();    // 345
String t = p.longestTitle();     // "Slow Rain"
```

`longer(a, b)` is static. It returns whichever playlist has more total seconds.

## Starter

```java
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
```

## Hint 1

What does one playlist need to remember between calls? That is your list of instance variables. Which of them must exist before the first `add`?

## Hint 2

Two lists that grow together are enough: one of titles, one of lengths, with the same song at the same position in both. Create both lists in the constructor. `longestTitle` is "best so far" with an index.

## Hint 3

```java
private String name;
private List<String> titles;
// one more list

public Playlist(String name) {
    this.name = name;
    titles = new ArrayList<>();
    // ...
}
```

`longer` has no `this`. It has to call `totalSeconds()` on each argument.

## Solution

```java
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
```

## Why it works

Each `new Playlist` runs the constructor, which makes fresh lists, so playlists never share songs. If the lists were `static`, there would be one pair for the whole class and a test would catch it. `longer` is static because it is a question about two playlists and neither one is special. It returns one of the objects it was given, not a copy.

Storing two matching lists works, but it's easy to update one and forget the other. A small `Song` class with one list of songs would be safer. Try it as a second version.
