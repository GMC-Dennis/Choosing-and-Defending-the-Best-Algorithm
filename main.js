// Sample input
const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 }
];

function isCompatible(set) {
  for (let i = 1; i < set.length; i++) {
    if (set[i].start < set[i - 1].end) return false;
  }
  return true;
}

function bruteForce(tasks) {
  const n = tasks.length;
  let best = [];

  function generate(i, current) {
    if (i === n) {
      if (isCompatible(current) && current.length > best.length) {
        best = [...current];
      }
      return;
    }

    current.push(tasks[i]);
    generate(i + 1, current);
    current.pop();

    generate(i + 1, current);
  }

  generate(0, []);
  return best;
}


function greedyActivitySelection(tasks) {
  const sorted = [...tasks].sort((a, b) => a.end - b.end);

  const result = [];
  let lastEnd = -Infinity;

  for (const task of sorted) {
    if (task.start >= lastEnd) {
      result.push(task);
      lastEnd = task.end;
    }
  }

  return result;
}


function testCorrectness() {
  console.log("CORRECTNESS TEST");

  const brute = bruteForce(tasks);
  const greedy = greedyActivitySelection(tasks);

  console.log("Brute Force Result:", brute);
  console.log("Greedy Result:", greedy);

  console.log(
    "Same result?",
    JSON.stringify(brute) === JSON.stringify(greedy)
  );
}


function generateTasks(n) {
  const tasks = [];
  for (let i = 0; i < n; i++) {
    const start = Math.floor(Math.random() * 10000);
    const end = start + Math.floor(Math.random() * 50) + 1;
    tasks.push({ start, end });
  }
  return tasks;
}


function testPerformance() {
  console.log("\nPERFORMANCE TEST");

  const bigTasks = generateTasks(10000);

  console.time("Greedy");
  greedyActivitySelection(bigTasks);
  console.timeEnd("Greedy");

  console.log("Brute Force skipped (too slow for large inputs)");
}


function testEdgeCases() {
  console.log("\nEDGE CASE TESTS");

  const allOverlapping = [
    { start: 1, end: 10 },
    { start: 2, end: 9 },
    { start: 3, end: 8 }
  ];

  const allNonOverlapping = [
    { start: 1, end: 2 },
    { start: 2, end: 3 },
    { start: 3, end: 4 }
  ];

  const sameTimes = [
    { start: 1, end: 3 },
    { start: 1, end: 2 },
    { start: 1, end: 4 }
  ];

  console.log("All Overlapping:", greedyActivitySelection(allOverlapping));
  console.log("All Non-Overlapping:", greedyActivitySelection(allNonOverlapping));
  console.log("Same Times:", greedyActivitySelection(sameTimes));
}

// Run the tests
testCorrectness();
testPerformance();
testEdgeCases();