---
id: fill-interface
title: Sign the contract
area: cs61b
type: fill
topic: interfaces
pattern: interface and implementation
difficulty: 1
minutes: 8
day: 14
runner: none
answers:
  - ["interface"]
  - ["miles()", "this.miles()"]
  - ["implements"]
  - ["@Override"]
  - ["public double miles()"]
  - ["Trip", "? extends Trip"]
  - ["trip.miles()", "(trip.miles())"]
---
## Prompt

Two kinds of trip each know their length in miles. Fill in the blanks so that `totalMiles` works for a list with both kinds in it. Blank 5 is the whole method header, without the `{`.

## Starter

```java
public __1__ Trip {
    double miles();

    default boolean isLong() {
        return __2__ > 100;
    }
}

public class BikeRide __3__ Trip {
    private double miles;

    public BikeRide(double miles) {
        this.miles = miles;
    }

    @Override
    public double miles() {
        return miles;
    }
}

public class Flight implements Trip {
    private double hours;

    public Flight(double hours) {
        this.hours = hours;
    }

    __4__
    __5__ {
        return hours * 500;
    }
}

public class TripTools {
    public static double totalMiles(List<__6__> trips) {
        double total = 0;
        for (Trip trip : trips) {
            total += __7__;
        }
        return total;
    }
}
```

## Hint 1

Which of the four types here has a method with no body? What keyword starts a type like that?

## Hint 2

Blank 5 has to match the method that `Trip` promises: same name, same parameters, same return type. It also needs the access word that every interface method has. A default method can only use other methods.

## Hint 3

`BikeRide` is complete except for one word. Compare `Flight` with it, line by line. The list must be able to hold both kinds, so its type is the thing they have in common.

## Solution

```java
public interface Trip {
    double miles();

    default boolean isLong() {
        return miles() > 100;
    }
}

public class BikeRide implements Trip {
    private double miles;

    public BikeRide(double miles) {
        this.miles = miles;
    }

    @Override
    public double miles() {
        return miles;
    }
}

public class Flight implements Trip {
    private double hours;

    public Flight(double hours) {
        this.hours = hours;
    }

    @Override
    public double miles() {
        return hours * 500;
    }
}

public class TripTools {
    public static double totalMiles(List<Trip> trips) {
        double total = 0;
        for (Trip trip : trips) {
            total += trip.miles();
        }
        return total;
    }
}
```

## Why it works

`totalMiles` never asks which kind of trip it has. It calls `miles()`, and each object answers in its own way: one reads a field, the other multiplies. Add a `BoatTrip` tomorrow and `totalMiles` works without a change.

In a real project each of these types goes in its own file.
