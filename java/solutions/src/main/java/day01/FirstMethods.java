package day01;

public class FirstMethods {

    public static int larger(int a, int b) {
        if (a > b) {
            return a;
        }
        return b;
    }

    public static int sumTo(int n) {
        int total = 0;
        for (int i = 1; i <= n; i += 1) {
            total += i;
        }
        return total;
    }

    public static int countChar(String s, char c) {
        int count = 0;
        for (int i = 0; i < s.length(); i += 1) {
            if (s.charAt(i) == c) {
                count += 1;
            }
        }
        return count;
    }
}
