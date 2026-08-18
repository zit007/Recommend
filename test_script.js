const assert = require('assert');
const { onResult } = require('./formatting_script.js');

function runTests() {
    console.log("Running tests for Datalogic Matrix M120 formatting script...");

    // Test helper to mock output object
    function createMockOutput() {
        return {
            written: null,
            write: function(str) { this.written = str; },
            append: function(str) { this.written = str; }
        };
    }

    // Scenario 1: Only Code 1 (x <= 500)
    {
        const results = [
            { x: 65, text: "CODE1_ABC" }
        ];
        const output = createMockOutput();
        const res = onResult(results, output);
        assert.strictEqual(output.written, "CODE1_ABC");
        assert.strictEqual(res, "CODE1_ABC");
        console.log("PASS: Scenario 1 (Only Code 1)");
    }

    // Scenario 1b: Only Code 1 with center.x
    {
        const results = [
            { center: { x: 80 }, string: "CODE1_DEF" }
        ];
        const output = createMockOutput();
        const res = onResult(results, output);
        assert.strictEqual(output.written, "CODE1_DEF");
        console.log("PASS: Scenario 1b (Code 1 with center.x and string property)");
    }

    // Scenario 2: Only Code 2 (x > 500)
    {
        const results = [
            { x: 550, text: "CODE2_XYZ" }
        ];
        const output = createMockOutput();
        const res = onResult(results, output);
        assert.strictEqual(output.written, "0000000000;CODE2_XYZ");
        assert.strictEqual(res, "0000000000;CODE2_XYZ");
        console.log("PASS: Scenario 2 (Only Code 2)");
    }

    // Scenario 3: Both codes (Code 1 and Code 2)
    {
        const results = [
            { x: 50, text: "CODE1_123" },
            { x: 580, text: "CODE2_456" }
        ];
        const output = createMockOutput();
        const res = onResult(results, output);
        assert.strictEqual(output.written, "CODE1_123;CODE2_456");
        assert.strictEqual(res, "CODE1_123;CODE2_456");
        console.log("PASS: Scenario 3 (Both codes, order 1 then 2)");
    }

    // Scenario 3b: Both codes in reverse order of discovery
    {
        const results = [
            { x: 600, text: "CODE2_456" },
            { x: 45, text: "CODE1_123" }
        ];
        const output = createMockOutput();
        const res = onResult(results, output);
        assert.strictEqual(output.written, "CODE1_123;CODE2_456");
        assert.strictEqual(res, "CODE1_123;CODE2_456");
        console.log("PASS: Scenario 3b (Both codes, order 2 then 1)");
    }

    // Scenario 4: No Read / empty results
    {
        const results = [];
        const output = createMockOutput();
        const res = onResult(results, output);
        assert.strictEqual(output.written, null);
        assert.strictEqual(res, undefined);
        console.log("PASS: Scenario 4 (No read / empty results)");
    }

    console.log("ALL TESTS PASSED SUCCESSFULLY!");
}

runTests();
