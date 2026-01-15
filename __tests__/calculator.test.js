import { divide } from '../src/calculator.js';

describe('divide', () => {
    test('Divide two positive numbers', () => {
        expect(divide(2, 1)).toBe(2);
    });

    test('Throw an error when input a is not a number', () => {
        expect(() => divide("a", 2)).toThrow("Both arguments must be numbers");
    });

    test('Throw an error when input b is not a number', () => {
        expect(() => divide(2, "b")).toThrow("Both arguments must be numbers");
    });

    test('Throw an error when input a is NaN', () => {
        expect(() => divide(NaN, 2)).toThrow("Arguments must not be NaN");
    });

    test('Throw an error when input b is NaN', () => {
        expect(() => divide(2, NaN)).toThrow("Arguments must not be NaN");
    });

    test('Throw an error when dividing by zero', () => {
        expect(() => divide(2, 0)).toThrow("Division by zero is not allowed.");
    });

});