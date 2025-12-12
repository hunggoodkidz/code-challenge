
/**
 * Method A — Iterative summation
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

export function sum_to_n_a(n: number): number {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}

/**
 * Method B — Mathematical formula
 * Uses the Gauss formula: n(n + 1) / 2
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 */

export function sum_to_n_b(n: number): number {
    return n * (n + 1) / 2;
}

/**
 * Method C — Recursive implementation
 * Time Complexity: O(n)
 * Space Complexity: O(n) due to recursion stack
 *
 * Notes:
 * - Less efficient because each recursive call adds stack overhead.
 * - In real production systems, avoid this for large n due to stack overflow risk.
 */

export function sum_to_n_c(n: number): number {
    if (n === 1) {
        return 1;
    }
    return n + sum_to_n_c(n - 1);
}

console.log(sum_to_n_a(5)); // 15
console.log(sum_to_n_b(5)); // 15
console.log(sum_to_n_c(5)); // 15