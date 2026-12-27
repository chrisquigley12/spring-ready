package day02;

/** Day 2: build an answer by walking along a string. */
public class StringTools {

    /** Returns how many characters of s are one of a, e, i, o, u. Every string here is lowercase. */
    public static int countVowels(String s) {
        String vowels = "aeiou";
        int count = 0;
        for (int i = 0; i < s.length(); i += 1) {
            if (vowels.indexOf(s.charAt(i)) != -1) {
                count += 1;
            }
        }
        return count;
    }

    /** Returns the characters at positions 0, 2, 4, and so on. everyOther("pencil") is "pni". */
    public static String everyOther(String s) {
        String result = "";
        for (int i = 0; i < s.length(); i += 2) {
            result += s.charAt(i);
        }
        return result;
    }

    /**
     * Returns s with each run of the same character squeezed down to one.
     * squeeze("aaabccd") is "abcd", and squeeze("abab") is "abab".
     */
    public static String squeeze(String s) {
        String result = "";
        for (int i = 0; i < s.length(); i += 1) {
            if (i == 0 || s.charAt(i) != s.charAt(i - 1)) {
                result += s.charAt(i);
            }
        }
        return result;
    }
}
