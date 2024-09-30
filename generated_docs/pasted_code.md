## Fibonacci Number Calculator

This documentation provides a comprehensive guide to the Fibonacci number calculator implemented in C++. This calculator utilizes a dynamic programming approach to efficiently compute Fibonacci numbers. 

### Overview

The Fibonacci sequence is a series of numbers where each number is the sum of the two preceding ones. The sequence starts with 0 and 1.  This code calculates the nth Fibonacci number using a dynamic programming approach, specifically the bottom-up method.

### Code Breakdown

The code defines a `Solution` class with a method `fib(n)`, which takes an integer `n` as input and returns the nth Fibonacci number. 

**`fib(n)` Method:**

1. **Base Cases:**
   - If `n` is 0, return 0.
   - If `n` is 1, return 1.

2. **Dynamic Programming Approach:**
   - Create a vector `dp` of size `n + 1` to store the Fibonacci numbers.
   - Initialize `dp[0]` to 0 and `dp[1]` to 1.
   - Iterate from 2 to `n`, calculating each Fibonacci number using the formula `dp[i] = dp[i - 1] + dp[i - 2]`.

3. **Return Result:**
   - Return `dp[n]`, which holds the nth Fibonacci number.

### Examples

```c++
#include <iostream>
#include <vector>

class Solution {
public:
    int fib(int n) {
        // Handle base cases
        if (n == 0) return 0;
        if (n == 1) return 1;
        
        // Create a vector to store Fibonacci numbers
        std::vector<int> dp(n + 1);
        dp[0] = 0;
        dp[1] = 1;
        
        // Fill the vector using the bottom-up approach
        for (int i = 2; i <= n; ++i) {
            dp[i] = dp[i - 1] + dp[i - 2];
        }
        
        return dp[n];
    }
};

int main() {
    Solution solution;
    
    // Test cases
    std::cout << "Fibonacci of 0: " << solution.fib(0) << std::endl; // Output: 0
    std::cout << "Fibonacci of 1: " << solution.fib(1) << std::endl; // Output: 1
    std::cout << "Fibonacci of 5: " << solution.fib(5) << std::endl; // Output: 5
    std::cout << "Fibonacci of 10: " << solution.fib(10) << std::endl; // Output: 55
    std::cout << "Fibonacci of 20: " << solution.fib(20) << std::endl; // Output: 6765
    
    return 0;
}
```

### Alternative Implementation (Iterative)

An alternative implementation using an iterative approach is provided below:

```c++
class Solution {
public:
    int fib(int n) {
        if (n == 0) return 0;
        if (n == 1) return 1;
        
        int prev2 = 0;
        int prev1 = 1;
        int current;
        
        for (int i = 2; i <= n; ++i) {
            current = prev1 + prev2;
            prev2 = prev1;
            prev1 = current;
        }
        
        return current;
    }
};
```

### Conclusion

This documentation provides a detailed explanation of the Fibonacci number calculator implemented using dynamic programming. The code demonstrates efficient computation of Fibonacci numbers, offering both the dynamic programming and iterative approaches. The code is well-commented and easy to understand, making it a valuable resource for learning about Fibonacci sequence calculations in C++.

