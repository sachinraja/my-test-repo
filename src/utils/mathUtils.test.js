/**
 * Tests for math utility functions
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { factorial, fibonacciSequence, isPrime, gcd, fastPower } from './mathUtils.js';

describe('Math Utils', () => {
  describe('factorial', () => {
    it('should calculate factorial of 0', () => {
      assert.strictEqual(factorial(0), 1);
    });

    it('should calculate factorial of 1', () => {
      assert.strictEqual(factorial(1), 1);
    });

    it('should calculate factorial of 5', () => {
      assert.strictEqual(factorial(5), 120);
    });

    it('should calculate factorial of 10', () => {
      assert.strictEqual(factorial(10), 3628800);
    });

    it('should throw error for negative numbers', () => {
      assert.throws(() => factorial(-1), /Factorial is not defined for negative numbers/);
    });
  });

  describe('fibonacciSequence', () => {
    it('should return empty array for n <= 0', () => {
      assert.deepStrictEqual(fibonacciSequence(0), []);
      assert.deepStrictEqual(fibonacciSequence(-5), []);
    });

    it('should return [0] for n = 1', () => {
      assert.deepStrictEqual(fibonacciSequence(1), [0]);
    });

    it('should return correct sequence for n = 2', () => {
      assert.deepStrictEqual(fibonacciSequence(2), [0, 1]);
    });

    it('should return correct sequence for n = 10', () => {
      assert.deepStrictEqual(fibonacciSequence(10), [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]);
    });

    it('should return correct sequence for n = 7', () => {
      assert.deepStrictEqual(fibonacciSequence(7), [0, 1, 1, 2, 3, 5, 8]);
    });
  });

  describe('isPrime', () => {
    it('should return false for numbers <= 1', () => {
      assert.strictEqual(isPrime(0), false);
      assert.strictEqual(isPrime(1), false);
      assert.strictEqual(isPrime(-5), false);
    });

    it('should return true for 2 and 3', () => {
      assert.strictEqual(isPrime(2), true);
      assert.strictEqual(isPrime(3), true);
    });

    it('should return false for composite numbers', () => {
      assert.strictEqual(isPrime(4), false);
      assert.strictEqual(isPrime(9), false);
      assert.strictEqual(isPrime(100), false);
    });

    it('should return true for prime numbers', () => {
      assert.strictEqual(isPrime(5), true);
      assert.strictEqual(isPrime(7), true);
      assert.strictEqual(isPrime(11), true);
      assert.strictEqual(isPrime(17), true);
      assert.strictEqual(isPrime(97), true);
    });
  });

  describe('gcd', () => {
    it('should calculate GCD of two positive numbers', () => {
      assert.strictEqual(gcd(48, 18), 6);
      assert.strictEqual(gcd(100, 50), 50);
      assert.strictEqual(gcd(17, 19), 1);
    });

    it('should handle zero', () => {
      assert.strictEqual(gcd(0, 5), 5);
      assert.strictEqual(gcd(5, 0), 5);
      assert.strictEqual(gcd(0, 0), 0);
    });

    it('should handle negative numbers', () => {
      assert.strictEqual(gcd(-48, 18), 6);
      assert.strictEqual(gcd(48, -18), 6);
      assert.strictEqual(gcd(-48, -18), 6);
    });
  });

  describe('fastPower', () => {
    it('should calculate power for positive exponents', () => {
      assert.strictEqual(fastPower(2, 10), 1024);
      assert.strictEqual(fastPower(5, 3), 125);
      assert.strictEqual(fastPower(3, 4), 81);
    });

    it('should return 1 for exponent 0', () => {
      assert.strictEqual(fastPower(5, 0), 1);
      assert.strictEqual(fastPower(100, 0), 1);
    });

    it('should handle negative exponents', () => {
      assert.strictEqual(fastPower(2, -1), 0.5);
      assert.strictEqual(fastPower(2, -2), 0.25);
    });

    it('should handle base 1', () => {
      assert.strictEqual(fastPower(1, 100), 1);
    });
  });
});

