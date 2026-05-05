// module.test.js
import mut from './module.js'; // MUT = Module Under Test

test('Testing sum -- success', () => {
  const expected = 30;
  const got = mut.sum(12, 18);
  expect(got).toBe(expected);
});
// tests for division function 
test('Testing division -- success', () => {
    const expected = 4;
    const got = mut.div(8, 2);
    expect(got).toBe(expected);
});

test('Testing negative number division -- success', () => {
    const expected = -5;
    const got = mut.div(-10, 2);
    expect(got).toBe(expected);
});

test('Testing floating number division -- success', () => {
    const expected = 2.5;
    const got = mut.div(5, 2);
    expect(got).toBe(expected);
});

test('Testing NaN -- success', () => {
    const got = mut.div(0, 0);
    expect(got).toBeNaN();
});
test('Testing infinity -- success', () => {
    const expected = Infinity;
    const got = mut.div(1, 0);
    expect(got).toBe(expected);
});

// tests for containsNumbers function 
test('Testing a string with letters -- success', () => {
    const expected = false;
    const got = mut.containsNumbers("abcdefg");
    expect(got).toBe(expected);
});
test('Testing a string with letters and numbers -- success', () => {
    const expected = true;
    const got = mut.containsNumbers("ab3de8g");
    expect(got).toBe(expected);
});
test('Testing a string with numbers -- success', () => {
    const expected = true;
    const got = mut.containsNumbers("123456");
    expect(got).toBe(expected);
});
test('Testing an empty string -- success', () => {
    const expected = false;
    const got = mut.containsNumbers("");
    expect(got).toBe(expected);
});

test('Testing a space -- fail', () => {
    const expected = false;
    const got = mut.containsNumbers(" ");
    expect(got).toBe(expected);
});

