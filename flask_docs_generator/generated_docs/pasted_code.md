##  Count Primes Documentation

This document provides an in-depth explanation of the `countPrimes` function, which implements the Sieve of Eratosthenes algorithm to efficiently count the number of prime numbers less than a given integer `n`. 

**Overview**

The `countPrimes` function is designed to calculate the number of prime numbers within a specified range. It leverages the Sieve of Eratosthenes algorithm, a highly efficient method for finding prime numbers within a given range.

**Code Structure**

The code consists of two primary parts:

1. **`Solution` Class:** Contains the `countPrimes` function, which performs the prime number counting.
2. **`main` Function:**  Provides test cases to illustrate the functionality of `countPrimes`.

**`Solution` Class**

```c++
class Solution {
public:
    int countPrimes(int n) {
        if (n <= 2) {
            return 0;
        }
        vector<bool> arr(n, true);
        int count = 0;

        arr[0] = arr[1] = false; // 0 and 1 are not primes

        for (int i = 2; i < n; i++) {
            if (arr[i]) {
                count++;
                // Mark all multiples of i as not prime
                for (int j = i * i; j < n; j += i) {
                    arr[j] = false;
                }
            }
        }
        return count;
    }
};
```

**`countPrimes` Function**

- **Input:** An integer `n`.
- **Output:** An integer representing the count of prime numbers less than `n`.

**Explanation:**

1. **Initialization:**
   - Checks if `n` is less than or equal to 2. If so, it returns 0 as there are no prime numbers less than or equal to 2.
   - Creates a boolean vector `arr` of size `n`, initializing all elements to `true`. This vector will be used to keep track of prime numbers.
   - Sets `arr[0]` and `arr[1]` to `false` because 0 and 1 are not prime numbers.

2. **Sieve of Eratosthenes:**
   - Iterates through the numbers from 2 to `n-1` (inclusive).
   - For each number `i`:
     - If `arr[i]` is `true`, it means `i` is a prime number.
     - Increment `count` to include this prime number.
     - Mark all multiples of `i` as not prime by setting `arr[j]` to `false`, where `j` is a multiple of `i` within the range of `n`.

3. **Return Count:**
   - After iterating through all numbers, the function returns the final `count` of prime numbers.

**`main` Function**

```c++
int main() {
    Solution solution;
    
    // Test case 1
    int n1 = 10;
    cout << "Number of primes less than " << n1 << " is: " << solution.countPrimes(n1) << endl;

    // Test case 2
    int n2 = 0;
    cout << "Number of primes less than " << n2 << " is: " << solution.countPrimes(n2) << endl;

    // Test case 3
    int n3 = 1;
    cout << "Number of primes less than " << n3 << " is: " << solution.countPrimes(n3) << endl;

    // Test case 4
    int n4 = 30;
    cout << "Number of primes less than " << n4 << " is: " << solution.countPrimes(n4) << endl;

    return 0;
}
```

**Test Cases:**

- **Test Case 1:** `n = 10`: Expected output: `4` (primes less than 10 are 2, 3, 5, 7).
- **Test Case 2:** `n = 0`: Expected output: `0` (no primes less than 0).
- **Test Case 3:** `n = 1`: Expected output: `0` (no primes less than 1).
- **Test Case 4:** `n = 30`: Expected output: `10` (primes less than 30 are 2, 3, 5, 7, 11, 13, 17, 19, 23, 29).

**Time Complexity:**

The algorithm has a time complexity of O(n log log n), which is significantly more efficient than checking each number individually for primality.

**Example Usage:**

```c++
#include <iostream>
#include <vector>
using namespace std;

// ... (Solution class definition from above) ...

int main() {
    Solution solution;
    int n = 100;
    int primeCount = solution.countPrimes(n);
    cout << "Number of primes less than " << n << ": " << primeCount << endl;
    return 0;
}
```

**Output:**

```
Number of primes less than 100: 25
```
