import {
	assertDeepEqual,
	assertEqual,
	clearOutput,
	printSummary,
	test,
} from "./toolkit/test.js";
import { runTests as runMergeIntervalsTests } from "./demo/mergeIntervals.test.js";
import { runTests as runMergeIntervals2Tests } from "./demo/mergeIntervals2.test.js";

clearOutput();

function add(a, b) {
	return a + b;
}

test("add returns correct sum", () => {
	assertEqual(add(2, 3), 5);
});

test("array deep equality works", () => {
	assertDeepEqual([[1, 2], [3, 4]], [[1, 2], [3, 4]]);
});

runMergeIntervalsTests();
runMergeIntervals2Tests();

printSummary();
