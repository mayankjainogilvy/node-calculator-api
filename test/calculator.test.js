import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, divide, modulo, power } from '../src/calculator.js';

test('add', () => assert.equal(add(2, 3), 5));
test('subtract', () => assert.equal(subtract(10, 4), 6));
test('multiply', () => assert.equal(multiply(3, 4), 12));
test('divide', () => assert.equal(divide(20, 5), 4));
test('divide by zero throws', () => assert.throws(() => divide(1, 0), /Division by zero/));
test('modulo', () => assert.equal(modulo(10, 3), 1));
test('modulo by zero throws', () => assert.throws(() => modulo(1, 0), /Modulo by zero/));
test('power', () => assert.equal(power(2, 8), 256));
test('power with zero exponent', () => assert.equal(power(5, 0), 1));
