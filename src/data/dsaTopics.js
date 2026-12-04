/**
 * Skills Seekers DSA Academy - Phases & 36 Structured Topics (Phases 0 to 4)
 * Original educational lessons, prerequisite DAG, completion criteria, and DSA Lab links.
 */

const PHASES = [
    {
        phase: 0,
        slug: 'phase-0',
        title: 'Phase 0 — Programming Foundations',
        level: 'beginner',
        badge: 'Start Here',
        description: 'Build rock-solid logic, debugging habits, complexity analysis, basic math, and recursion dry-run skills before tackling heavy data structures.'
    },
    {
        phase: 1,
        slug: 'phase-1',
        title: 'Phase 1 — Core Data Structures',
        level: 'beginner',
        badge: 'Core Toolkit',
        description: 'Master arrays, hashing, strings, sorting, binary search, two pointers, sliding window, linked lists, stacks, and queues.'
    },
    {
        phase: 2,
        slug: 'phase-2',
        title: 'Phase 2 — Problem-Solving Patterns',
        level: 'intermediate',
        badge: 'Pattern Mastery',
        description: 'Recognize reusable algorithmic patterns: prefix sums, fast/slow pointers, binary search on answers, monotonic stacks, greedy, intervals, backtracking, and bits.'
    },
    {
        phase: 3,
        slug: 'phase-3',
        title: 'Phase 3 — Advanced Data Structures',
        level: 'intermediate',
        badge: 'Hierarchical & Graphs',
        description: 'Conquer trees, BSTs, heaps, tries, graph traversals, topological sorting, Disjoint Set Union (MST), and shortest paths.'
    },
    {
        phase: 4,
        slug: 'phase-4',
        title: 'Phase 4 — Advanced Algorithms',
        level: 'advanced',
        badge: 'Interview Mastery',
        description: 'Solve optimization challenges with 1D/2D DP, knapsack, grid paths, string DP, tree/partition DP, KMP, and range query trees.'
    }
];

function defineTopic({
    slug, phase, sortOrder, title, level, estimatedHours, prerequisites = [],
    summary, learningObjectives, completionCriteria, revisionCheckpoint,
    dsaLabPath = '', dsaLabLabel = '', visualType = '',
    lesson
}) {
    const phaseMeta = PHASES.find(p => p.phase === phase);
    return {
        slug,
        phase,
        phaseTitle: phaseMeta ? phaseMeta.title : `Phase ${phase}`,
        sortOrder,
        title,
        level,
        estimatedHours,
        prerequisites,
        summary,
        learningObjectives,
        completionCriteria,
        revisionCheckpoint,
        dsaLabPath,
        dsaLabLabel,
        visualType,
        lesson: {
            slug: `lesson-${slug}`,
            topicSlug: slug,
            title,
            ...lesson
        }
    };
}

const TOPICS = [
    // ── PHASE 0: PROGRAMMING FOUNDATIONS ──────────────────────────────────────
    defineTopic({
        slug: 'p0-basics-debugging',
        phase: 0,
        sortOrder: 1,
        title: 'Programming Basics, Logic Building & I/O Debugging',
        level: 'beginner',
        estimatedHours: 2.5,
        prerequisites: [],
        summary: 'Control flow, dry-running loops step by step, off-by-one boundary safety, and systematic input/output debugging.',
        learningObjectives: [
            'Trace nested loops and conditional branches manually with small test inputs.',
            'Catch off-by-one loop bounds (`i < n` vs `i <= n`) before running code.',
            'Print intermediate state cleanly to isolate logic errors.'
        ],
        completionCriteria: 'Complete concept check and solve at least 2 Phase 0 warm-up problems.',
        revisionCheckpoint: 'Can you trace a 2-loop trace table by hand without running a compiler?',
        lesson: {
            conceptExplanation: 'Competitive and interview coding starts with translating plain English rules into loops, conditionals, and helper functions. Most early bugs are not missing data structures — they come from skipping dry runs on boundary inputs.',
            whyUseful: 'Even advanced Dynamic Programming or Graph algorithms collapse if an inner loop boundary (`< n` vs `<= n - 1`) indexes past an array.',
            intuition: 'Treat your code like a slow-motion ledger: write column headers for each variable (`i`, `count`, `ans`) and update row-by-row for a tiny input (`n = 3`).',
            stepByStep: [
                'Clarify expected output format, return type, and empty/zero cases.',
                'Write a loop with clear start and inclusive/exclusive end bounds.',
                'Trace `i = 0`, `i = 1`, and `i = n - 1` mentally to confirm termination.',
                'Test special inputs (`n = 0`, `n = 1`, negative values) before submitting.'
            ],
            pseudocode: `function countMultiples(n):
    result = []
    for i from 1 to n:
        if i % 15 == 0: append "FizzBuzz"
        else if i % 3 == 0: append "Fizz"
        else if i % 5 == 0: append "Buzz"
        else: append str(i)
    return result`,
            timeComplexity: 'O(n) for single loop traversal; O(n^2) for nested pair loops',
            spaceComplexity: 'O(1) auxiliary variables (excluding output list)',
            commonMistakes: [
                'Checking `i % 3 == 0` before `i % 15 == 0` in cascading if-else chains.',
                'Mutating loop counters inside the loop body unintentionally.',
                'Using `==` or integer overflow on large multiplications before casting.'
            ],
            edgeCases: ['Minimum constraints (`n = 1`, `n = 0`)', 'Negative integers or zero divisors', 'Integer overflow near 32-bit `2^31 - 1`'],
            whenToUse: ['Any brute-force simulation, state-machine loop, or string formatting warm-up.', 'Whenever verifying logic before adding optimizations.'],
            approachComparison: 'Printing state tables builds intuition faster than guessing random fixes inside an IDE.'
        }
    }),

    defineTopic({
        slug: 'p0-arrays-strings-basics',
        phase: 0,
        sortOrder: 2,
        title: 'Arrays & Strings Memory Mechanics',
        level: 'beginner',
        estimatedHours: 3.0,
        prerequisites: ['p0-basics-debugging'],
        summary: 'Contiguous memory indexing, mutability vs immutability in strings, in-place swaps, and linear traversal patterns.',
        learningObjectives: [
            'Understand O(1) index access vs O(n) insertion/deletion in contiguous arrays.',
            'Perform in-place array/character swaps using two opposite ends.',
            'Handle ASCII character codes cleanly without unnecessary extra strings.'
        ],
        completionCriteria: 'Master in-place swaps and solve 2 foundational array/string problems.',
        revisionCheckpoint: 'Re-explain why string concatenation inside a loop becomes O(n^2) in immutable languages.',
        dsaLabPath: '/dsa/dsa-sliding-window.html',
        dsaLabLabel: 'Array & Pointer Simulation',
        visualType: 'sliding-window',
        lesson: {
            conceptExplanation: 'An array stores elements side-by-side in memory so index `i` is reachable in O(1) arithmetic (`base + i * size`). A string is conceptually a character array, though in Java/Python/JS strings are immutable so character edits create new copies unless using a mutable buffer.',
            whyUseful: 'Over 40% of interview questions operate directly on arrays or strings. Knowing memory cost avoids accidental O(n^2) string building.',
            intuition: 'Imagine numbered lockers side by side. Swapping indices `left` and `right` is instant O(1), whereas inserting into locker #0 requires shifting every later item one step right.',
            stepByStep: [
                'Initialize pointers `left = 0` and `right = length - 1`.',
                'Swap `arr[left]` and `arr[right]` using a temp variable.',
                'Move `left++` and `right--` until `left >= right`.',
                'Return modified in-place array without allocating a copy.'
            ],
            pseudocode: `function reverseInPlace(chars):
    l = 0, r = len(chars) - 1
    while l < r:
        swap(chars[l], chars[r])
        l += 1
        r -= 1`,
            timeComplexity: 'O(n) single pass',
            spaceComplexity: 'O(1) extra space for in-place array/char buffer',
            commonMistakes: [
                'Appending `res += ch` in Python/Java loops instead of joining a list / `StringBuilder`.',
                'Accessing `arr[i + 1]` on the last index `i = n - 1`.'
            ],
            edgeCases: ['Empty array or length-1 string', 'Palindrome with odd vs even lengths', 'Trailing/leading spaces in sentences'],
            whenToUse: ['Whenever order matters and elements live in sequential slots.', 'In-place transformations with O(1) memory limit.'],
            approachComparison: 'Copying into a reverse array uses O(n) space; swapping two indices from both ends is strictly O(1) space.'
        }
    }),

    defineTopic({
        slug: 'p0-basic-math',
        phase: 0,
        sortOrder: 3,
        title: 'Basic Mathematics & Modular Arithmetic',
        level: 'beginner',
        estimatedHours: 3.0,
        prerequisites: ['p0-basics-debugging'],
        summary: 'Digit extraction, GCD/LCM, Sieve of Eratosthenes, fast modular exponentiation, and overflow-safe arithmetic.',
        learningObjectives: [
            'Extract and reconstruct digits cleanly (`x % 10`, `x / 10`).',
            'Compute `pow(x, n)` in O(log n) using binary exponentiation.',
            'Generate primes up to N in O(N log log N) with the Sieve of Eratosthenes.'
        ],
        completionCriteria: 'Implement digit reversal, prime counting, and binary exponentiation without overflow.',
        revisionCheckpoint: 'Verify negative exponent handling (`n = -2^31`) in fast power.',
        lesson: {
            conceptExplanation: 'Number properties allow eliminating inner loops entirely. Modulo (`%`) extracts last digits or wraps hashes, Euclidean division finds GCD in O(log min(a,b)), and squaring halves exponents every step.',
            whyUseful: 'Math tricks underpin hashing, cryptography, binary search bounds, and large constraint problems (`n <= 10^9`).',
            intuition: 'Instead of multiplying `x` by itself 16 times, square `x -> x^2 -> x^4 -> x^8 -> x^16` in just 4 multiplications.',
            stepByStep: [
                'Handle base cases: `n == 0` returns `1`; if `n < 0`, convert `x = 1/x` and `n = -n` using 64-bit integer.',
                'While `n > 0`: if `n` is odd, multiply `ans *= x`.',
                'Square `x *= x` and halve `n = floor(n / 2)`.'
            ],
            pseudocode: `function fastPow(x, n):
    if n < 0: x = 1 / x; n = -n
    ans = 1.0
    while n > 0:
        if n % 2 == 1: ans *= x
        x *= x
        n = n // 2
    return ans`,
            timeComplexity: 'O(log n) for fastPow; O(n log log n) for Sieve',
            spaceComplexity: 'O(1) iterative fastPow; O(n) sieve boolean array',
            commonMistakes: [
                'Negating 32-bit `INT_MIN (-2147483648)` overflows `int` — promote `n` to 64-bit `long`.',
                'Checking primality up to `n` instead of `sqrt(n)`.'
            ],
            edgeCases: ['`x = 0` or `n = -2^31`', 'Signed integer overflow when reversing digits (`Reverse Integer`)', '`n <= 2` in `Count Primes`'],
            whenToUse: ['Large exponents, prime filtering, digit manipulation, overflow-checked conversions.'],
            approachComparison: 'Linear multiplication O(n) times out at `n = 10^9`; binary exponentiation takes at most ~31 steps.'
        }
    }),

    defineTopic({
        slug: 'p0-complexity',
        phase: 0,
        sortOrder: 4,
        title: 'Time & Space Complexity (Big-O Analysis)',
        level: 'beginner',
        estimatedHours: 2.5,
        prerequisites: ['p0-arrays-strings-basics', 'p0-basic-math'],
        summary: 'Predict runtime from problem constraints (`N <= 10^5` -> O(N log N)), analyze amortized costs, and count call-stack memory.',
        learningObjectives: [
            'Estimate acceptable algorithm complexity directly from constraint sizes (`N`).',
            'Differentiate worst-case, average-case, and amortized O(1) operations.',
            'Include recursion stack frames when computing auxiliary space complexity.'
        ],
        completionCriteria: 'Analyze brute-force vs optimal bounds accurately before coding any problem.',
        revisionCheckpoint: 'Given `N = 10^5`, identify which complexities pass vs hit Time Limit Exceeded (TLE).',
        dsaLabPath: '/dsa/dsa-bubble-sort.html',
        dsaLabLabel: 'Compare O(N^2) vs O(N log N)',
        visualType: 'sorting',
        lesson: {
            conceptExplanation: 'Big-O measures how operations and extra memory grow relative to input size `N`, ignoring constant factors. Typical online judges execute ~10^7–10^8 simple operations per second.',
            whyUseful: 'Constraints spoil the intended pattern: `N <= 20` hints backtracking `O(2^N)`; `N <= 10^5` demands `O(N log N)` or `O(N)`.',
            intuition: 'If input doubles from 1,000 to 2,000: O(N) doubles work, O(N^2) quadruples work, while O(log N) adds just ONE extra step.',
            stepByStep: [
                'Read constraints first (`N = 100`, `10^4`, `10^5`, `10^9`).',
                'Count nested work per element (beware hidden `indexOf`/`includes`/`sort` inside loops!).',
                'Compute extra space created (`HashMap` O(N), call stack depth `H`).'
            ],
            pseudocode: `Rule of Thumb (1 sec ~ 10^8 ops):
- N <= 12        -> O(N!) / O(2^N) permutations
- N <= 25        -> O(2^N) backtracking / bitmask
- N <= 10^3      -> O(N^2) nested loops / 2D DP
- N <= 10^5      -> O(N log N) sorting, heap, binary search
- N <= 10^7      -> O(N) single pass / hashing / sliding window
- N >= 10^9      -> O(log N) binary search / O(1) math`,
            timeComplexity: 'O(1) < O(log N) < O(sqrt N) < O(N) < O(N log N) < O(N^2) < O(2^N)',
            spaceComplexity: 'Count auxiliary heap allocations PLUS recursion stack height',
            commonMistakes: [
                'Assuming `O(n)` recursion uses `O(1)` space (forgetting O(n) call-stack frames!).',
                'Calling `slice()` or `substr()` inside a loop and adding hidden O(n) per iteration.'
            ],
            edgeCases: ['Multi-variable complexity like `O(V + E)` or `O(N * W)`', 'Amortized dynamic array doubling vs worst-case reallocation'],
            whenToUse: ['Before writing code on EVERY single coding interview problem!'],
            approachComparison: 'Quick complexity estimation prevents spending 20 minutes implementing an O(N^2) brute force when `N = 10^5`.'
        }
    }),

    defineTopic({
        slug: 'p0-recursion-basics',
        phase: 0,
        sortOrder: 5,
        title: 'Basic Recursion & Call-Stack Dry Runs',
        level: 'beginner',
        estimatedHours: 3.5,
        prerequisites: ['p0-complexity'],
        summary: 'Base cases, recurrence relations, trusting sub-problem contracts, and drawing recursion call trees accurately.',
        learningObjectives: [
            'Identify base cases cleanly before writing recursive calls.',
            'Draw a complete call tree to detect overlapping subproblems or exponential blowup.',
            'Convert simple tail or linear recurrences into O(1)-space iterative loops.'
        ],
        completionCriteria: 'Trace Fibonacci call tree by hand and solve 3 introductory recursion problems.',
        revisionCheckpoint: 'Explain why naive `fib(n)` is O(2^n) time and O(n) stack space.',
        dsaLabPath: '/dsa/dsa-recursion-backtracking.html',
        dsaLabLabel: 'Visualize Recursion Call Tree',
        visualType: 'recursion',
        lesson: {
            conceptExplanation: 'Recursion solves a big problem by delegating smaller identical subproblems to itself until hitting a trivial base case. Every recursive call pushes a frame (parameters + return address) onto the system call stack.',
            whyUseful: 'Trees, Graphs (DFS), Backtracking, Divide & Conquer, and Dynamic Programming are all built directly on recursive thinking.',
            intuition: 'Imagine asking someone behind you in line: "How many people are behind you, plus 1?" Each person waits for the answer from behind until the very last person says "0"!',
            stepByStep: [
                'Define the exact meaning of `solve(params)` (its contract).',
                'Write stopping base case(s) first (`if n <= 1 return n`).',
                'Express the answer using smaller valid inputs (`solve(n - 1) + solve(n - 2)`).',
                'Verify every branch strictly progresses toward a base case.'
            ],
            pseudocode: `function fibRecursive(n):
    if n <= 1: return n
    return fibRecursive(n - 1) + fibRecursive(n - 2)

function fibIterative(n):
    if n <= 1: return n
    prev2 = 0, prev1 = 1
    for i from 2 to n:
        curr = prev1 + prev2
        prev2 = prev1; prev1 = curr
    return prev1`,
            timeComplexity: 'O(2^n) naive branching vs O(n) linear/memoized',
            spaceComplexity: 'O(n) stack depth for naive recursion; O(1) iterative',
            commonMistakes: [
                'Missing base case or calling recursive step with unchanged parameters -> Stack Overflow.',
                'Recomputing identical states blindly (`fib(3)` called multiple times) without noticing branching blowup.'
            ],
            edgeCases: ['`n = 0` and `n = 1` base inputs', 'Maximum stack depth (~10^4 frames in Node/Python)'],
            whenToUse: ['Tree traversals, Divide & Conquer, generating combinations/permutations.'],
            approachComparison: 'Recursion yields cleaner code for trees/backtracking; iteration avoids call-stack overhead for linear sequences.'
        }
    }),

    defineTopic({
        slug: 'p0-hashing-basics',
        phase: 0,
        sortOrder: 6,
        title: 'Hashing & Frequency Counting Fundamentals',
        level: 'beginner',
        estimatedHours: 3.0,
        prerequisites: ['p0-arrays-strings-basics', 'p0-complexity'],
        summary: 'Trade O(n) memory for O(1) average lookup using hash sets, hash maps, and fixed 26-letter frequency arrays.',
        learningObjectives: [
            'Replace O(n^2) nested pair/duplicate checks with single-pass HashMap/HashSet lookups.',
            'Choose between a fixed `[26]` frequency array vs dynamic HashMap depending on character set.',
            'Solve complement lookups (`target - num`) cleanly in one pass.'
        ],
        completionCriteria: 'Solve `Contains Duplicate`, `Valid Anagram`, and `Two Sum` in O(n) time.',
        revisionCheckpoint: 'Explain why `Two Sum` inserts AFTER checking `seen.has(target - num)`.',
        lesson: {
            conceptExplanation: 'A hash table maps keys (numbers, characters, strings) through a hash function into array buckets, supporting expected O(1) insert, delete, and lookup. This eliminates inner linear scans.',
            whyUseful: 'Turning O(n^2) search into O(n) via hash lookup is the single highest-frequency optimization in technical interviews.',
            intuition: 'Checking if someone in a crowd shares your birthday by asking each person is O(n). Looking up today’s date in a guest registry book takes O(1) glance.',
            stepByStep: [
                'Ask: "As I scan left to right, what past information would let me answer in O(1)?"',
                'Check if complement/key exists in HashMap BEFORE inserting current element (prevents self-matching).',
                'Store value -> index (for index recovery) or value -> count (for frequencies).'
            ],
            pseudocode: `function twoSum(nums, target):
    seen = empty Map()   // value -> index
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i`,
            timeComplexity: 'O(n) expected single pass',
            spaceComplexity: 'O(n) for map; O(1) fixed-size 26-char array for lowercase English',
            commonMistakes: [
                'Inserting all elements into map upfront and accidentally reusing the same element index `i` for `target = 2 * nums[i]`.',
                'Ignoring hash collisions on worst-case adversarial inputs vs average O(1).'
            ],
            edgeCases: ['Duplicate numbers (`[3, 3]`, target 6)', 'Negative numbers as keys', 'Empty strings or mismatched lengths in anagrams'],
            whenToUse: ['Finding pairs summing to K, counting frequencies, deduplication, O(1) membership queries.'],
            approachComparison: 'Sorting + Two Pointers uses O(n log n) time / O(1) space; HashMap achieves O(n) time at O(n) space and preserves original indices.'
        }
    }),

    // ── PHASE 1: CORE DATA STRUCTURES ─────────────────────────────────────────
    defineTopic({
        slug: 'p1-arrays-hashing',
        phase: 1,
        sortOrder: 7,
        title: 'Arrays & Hashing Patterns',
        level: 'beginner',
        estimatedHours: 4.5,
        prerequisites: ['p0-hashing-basics'],
        summary: 'Signature grouping (`Group Anagrams`), bucket frequencies, prefix/suffix products without division, and O(n) sequence starts.',
        learningObjectives: [
            'Design canonical keys (sorted chars or `#count` tuples) to group equivalence classes.',
            'Compute prefix and suffix passes to avoid division-by-zero edge cases.',
            'Identify sequence-start candidates (`num - 1` absent) for O(n) consecutive runs.'
        ],
        completionCriteria: 'Solve at least 4 medium Arrays & Hashing problems including `Longest Consecutive Sequence`.',
        revisionCheckpoint: 'Verify why checking `!set.has(x - 1)` keeps `Longest Consecutive Sequence` strictly O(n).',
        lesson: {
            conceptExplanation: 'Beyond simple frequency maps, interview problems combine hashing with canonical signatures, bucket sorting (where frequencies <= N become bucket indices), and index-as-hash sign flipping for O(1) space.',
            whyUseful: 'Questions like `Product of Array Except Self` and `Group Anagrams` appear constantly in screening rounds.',
            intuition: 'For `Longest Consecutive Sequence`, only start counting upward when `x - 1` is NOT present — that guarantees each number is visited at most twice total!',
            stepByStep: [
                'Put all elements into a `Set`.',
                'Loop through unique numbers in the `Set`.',
                'Only start a streak check if `!set.has(x - 1)`.',
                'Increment `curr = x + 1` while `set.has(curr)` and update `maxLen`.'
            ],
            pseudocode: `function longestConsecutive(nums):
    s = Set(nums), best = 0
    for x in s:
        if (x - 1) not in s:
            len = 1
            while (x + len) in s:
                len += 1
            best = max(best, len)
    return best`,
            timeComplexity: 'O(n) — each element participates in at most one inner while loop',
            spaceComplexity: 'O(n) HashSet / prefix arrays (O(1) extra for in-place prefix+suffix product)',
            commonMistakes: [
                'Iterating over original `nums` (with duplicates) instead of deduplicated `Set`, risking O(n^2) on repeats.',
                'Using total product divided by `nums[i]` when `nums` contains zeros.'
            ],
            edgeCases: ['Multiple zeros in input array', 'Empty array or all identical elements', 'Negative consecutive numbers'],
            whenToUse: ['Grouping items by invariant property, Top-K frequency without sorting, O(n) streak/missing detection.'],
            approachComparison: 'Sorting gives O(n log n) with O(1) space; Hashing achieves O(n) time when extra space is permitted.'
        }
    }),

    defineTopic({
        slug: 'p1-strings',
        phase: 1,
        sortOrder: 8,
        title: 'String Manipulation & Parsing',
        level: 'beginner',
        estimatedHours: 3.5,
        prerequisites: ['p0-arrays-strings-basics', 'p1-arrays-hashing'],
        summary: 'Vertical/prefix comparisons, whitespace tokenization, safe integer parsing (`atoi`), and frequency-bucket sorting.',
        learningObjectives: [
            'Parse numeric strings with signs, leading whitespace, and 32-bit clamping cleanly.',
            'Reverse word ordering while collapsing redundant spaces.',
            'Compare horizontal vs vertical prefix shrinking for shared prefixes.'
        ],
        completionCriteria: 'Solve `Longest Common Prefix`, `Reverse Words in a String`, and `String to Integer (atoi)`.',
        revisionCheckpoint: 'Trace `+0012a4` and `-999999999999` through your `atoi` parser.',
        lesson: {
            conceptExplanation: 'Real-world string interviews test careful state handling: trimming delimiters, parsing integers digit-by-digit with overflow checks BEFORE multiplying by 10, and sorting characters by frequency.',
            whyUseful: 'Parsers test attention to detail and edge-case discipline more than fancy algorithms.',
            intuition: 'Before doing `num = num * 10 + digit`, check if `num > Math.floor((INT_MAX - digit) / 10)` so multiplication never overflows 32 bits.',
            stepByStep: [
                'Advance index `i` over leading spaces.',
                'Read optional `+` or `-` sign once.',
                'Consume digits `0-9`, checking overflow limit BEFORE updating accumulator.',
                'Stop immediately on the first non-digit character.'
            ],
            pseudocode: `function myAtoi(s):
    i = skipSpaces(s)
    sign = readOptionalSign(s, i)
    num = 0
    while i < len(s) and isDigit(s[i]):
        d = int(s[i])
        if exceeds32BitLimit(num, d, sign): return clampedLimit(sign)
        num = num * 10 + d
        i += 1
    return sign * num`,
            timeComplexity: 'O(n) linear scan',
            spaceComplexity: 'O(1) extra for parsing; O(n) for word output / frequency buckets',
            commonMistakes: [
                'Only clamping after 32-bit signed overflow already corrupted `num`.',
                'Forgetting multiple spaces between words when splitting strings.'
            ],
            edgeCases: ['Only whitespace `""` or `"   "`', 'Overflow past `-2^31` or `2^31 - 1`', 'Words separated by multiple spaces'],
            whenToUse: ['Tokenization, prefixes, parsing formats, character-count sorting.'],
            approachComparison: 'Regex helpers hide pitfalls during coding; manual index scanning guarantees O(1) space and clean edge control.'
        }
    }),

    defineTopic({
        slug: 'p1-sorting',
        phase: 1,
        sortOrder: 9,
        title: 'Sorting Algorithms & Custom Comparators',
        level: 'beginner',
        estimatedHours: 4.0,
        prerequisites: ['p0-recursion-basics'],
        summary: 'Quadratic sorts vs O(N log N) Divide & Conquer (Merge Sort, Quick Sort), Dutch National Flag 3-way partition, and Inversion Counting.',
        learningObjectives: [
            'Contrast stability and worst-case guarantees of Insertion, Merge, Quick, and Radix/Bucket Sort.',
            'Use Dutch National Flag 3-pointer partitioning (`0/1/2`) in O(n) time, O(1) space.',
            'Adapt Merge Sort merge step to count inversions in O(n log n).'
        ],
        completionCriteria: 'Explore Merge/Quick Sort in DSA Lab and solve `Sort Colors` + `Sort an Array` + `Count Inversions`.',
        revisionCheckpoint: 'Explain why Merge Sort handles Linked Lists & Inversion Counts naturally while Quick Sort can degrade to O(N^2) without randomized pivot.',
        dsaLabPath: '/dsa/dsa-merge-sort.html',
        dsaLabLabel: 'Visualize Sorting Algorithms in DSA Lab',
        visualType: 'sorting',
        lesson: {
            conceptExplanation: 'Sorting organizes unordered data so binary search, greedy choices, two pointers, and interval merging become possible in O(N) afterwards. Divide-and-conquer sorts split N into halves (O(log N) levels x O(N) work = O(N log N)).',
            whyUseful: 'Counting inversions, Kth largest via Quickselect, and Dutch National Flag partitioning all directly reuse Merge Sort and Quick Sort mechanics.',
            intuition: 'Merge Sort asks: "Sort left half, sort right half, then zip two sorted lists together." During that zip step, whenever `right[j] < left[i]`, every remaining item from `i..mid` in left forms an inversion with `right[j]`!',
            stepByStep: [
                'Split `[lo..hi]` at `mid = (lo + hi) >> 1`.',
                'Recursively sort `[lo..mid]` and `[mid+1..hi]`.',
                'Merge sorted halves with two pointers while accumulating `(mid - i + 1)` inversions when taking from right.'
            ],
            pseudocode: `function mergeSort(arr, lo, hi):
    if lo >= hi: return
    mid = lo + (hi - lo) // 2
    mergeSort(arr, lo, mid)
    mergeSort(arr, mid + 1, hi)
    mergeSortedHalves(arr, lo, mid, hi)`,
            timeComplexity: 'O(N log N) guaranteed for Merge Sort; O(N log N) avg Quick Sort',
            spaceComplexity: 'O(N) auxiliary buffer for Merge Sort; O(log N) stack for Quick Sort',
            commonMistakes: [
                'Selecting first element always as Quick Sort pivot on already-sorted arrays -> O(N^2).',
                'Advancing `mid` in Dutch National Flag (`Sort Colors`) right after swapping with `high` — the incoming element from `high` hasn’t been inspected yet!'
            ],
            edgeCases: ['Already sorted or reverse-sorted arrays', 'Many duplicate values (3-way partitioning helps)', 'Single-element or empty array'],
            whenToUse: ['Preprocessing for intervals/two pointers, fixed-range sorting (`0/1/2`), inversion counting.'],
            approachComparison: 'Use Merge Sort when stability or guaranteed O(N log N) matters; Quick Sort (randomized) uses less heap memory.'
        }
    }),

    defineTopic({
        slug: 'p1-binary-search',
        phase: 1,
        sortOrder: 10,
        title: 'Binary Search on 1D & 2D Arrays',
        level: 'beginner',
        estimatedHours: 4.5,
        prerequisites: ['p1-sorting'],
        summary: 'Standard binary search, lower/upper bounds, rotated sorted arrays (detecting sorted half), peaks, and 2D matrix flattening.',
        learningObjectives: [
            'Write overflow-safe `mid = lo + Math.floor((hi - lo) / 2)` without infinite loops.',
            'Find lower bound (first `>= target`) and upper bound (first `> target`).',
            'Search rotated sorted arrays by identifying which half `[lo..mid]` or `[mid..hi]` is monotonic.'
        ],
        completionCriteria: 'Run Binary Search in DSA Lab and solve 5 problems including Rotated Sorted Array & 2D Matrix.',
        revisionCheckpoint: 'Write both inclusive `[lo, hi]` and lower-bound `[lo, hi)` templates cleanly without off-by-one bugs.',
        dsaLabPath: '/dsa/dsa-binary-search.html',
        dsaLabLabel: 'Visualize Binary Search in DSA Lab',
        visualType: 'binary-search',
        lesson: {
            conceptExplanation: 'Whenever data has sorted or monotonic structure, inspecting the middle element discards half the remaining search space immediately. Even a rotated sorted array always keeps at least one of its two halves strictly sorted.',
            whyUseful: 'Reduces O(N) scanning down to ~20 steps even for N = 1,000,000.',
            intuition: 'For rotated arrays: compare `nums[lo] <= nums[mid]`. If true, the left half is sorted — check if `target` lies inside `[nums[lo], nums[mid])`; otherwise go right!',
            stepByStep: [
                'Set `lo = 0, hi = n - 1`.',
                'Compute `mid = lo + Math.floor((hi - lo) / 2)`.',
                'If `nums[mid] === target`, return `mid` (or record candidate and squeeze toward boundary).',
                'Otherwise discard the impossible half safely.'
            ],
            pseudocode: `function searchRotated(nums, target):
    lo = 0, hi = len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target: return mid
        if nums[lo] <= nums[mid]:   // left half sorted
            if nums[lo] <= target < nums[mid]: hi = mid - 1
            else: lo = mid + 1
        else:                       // right half sorted
            if nums[mid] < target <= nums[hi]: lo = mid + 1
            else: hi = mid - 1
    return -1`,
            timeComplexity: 'O(log N) for 1D arrays; O(log(R * C)) for 2D sorted matrix',
            spaceComplexity: 'O(1) iterative space',
            commonMistakes: [
                'Infinite loop when `lo = mid` under `lo < hi` using floor division.',
                'Storing `(lo + hi) / 2` in signed 32-bit C++/Java integers.'
            ],
            edgeCases: ['Target smaller than min or larger than max', 'Array of size 1', 'Duplicates causing `nums[lo] == nums[mid]`'],
            whenToUse: ['Sorted array queries, boundary searches (first/last position), peaks, 2D sorted matrices.'],
            approachComparison: 'Linear scan is O(N); Binary Search achieves O(log N) whenever sortedness/monotonicity holds.'
        }
    }),

    defineTopic({
        slug: 'p1-two-pointers',
        phase: 1,
        sortOrder: 11,
        title: 'Two Pointers Technique',
        level: 'beginner',
        estimatedHours: 4.0,
        prerequisites: ['p1-sorting', 'p1-arrays-hashing'],
        summary: 'Opposite-end converging pointers (`Two Sum II`, `Container With Most Water`, `3Sum`) and same-direction reader/writer pointers (`Move Zeroes`).',
        learningObjectives: [
            'Apply opposite-end pointers on sorted arrays to shrink search space in O(n).',
            'Maintain a write pointer cleanly for in-place compaction (`Move Zeroes`, `Remove Duplicates`).',
            'Skip duplicate triplets properly in `3Sum` and `4Sum`.'
        ],
        completionCriteria: 'Solve `Valid Palindrome`, `Two Sum II`, `3Sum`, and `Container With Most Water`.',
        revisionCheckpoint: 'Prove why moving the shorter wall pointer in `Container With Most Water` can never miss a taller optimal area.',
        dsaLabPath: '/dsa/dsa-sliding-window.html',
        dsaLabLabel: 'Visualize Two Pointers in DSA Lab',
        visualType: 'sliding-window',
        lesson: {
            conceptExplanation: 'Two Pointers tracks two indices across a linear sequence so each index moves monotonically (never resetting backward), reducing O(N^2) nested loops to O(N).',
            whyUseful: 'Gives O(1) extra space solutions for pair/triplet sums, merging sorted arrays, palindrome verification, and trapping water.',
            intuition: 'If `nums[l] + nums[r]` in a sorted array is TOO BIG, decreasing `l` would only move past valid smaller options? No — moving `r--` strictly shrinks the sum, while `l++` strictly grows it!',
            stepByStep: [
                'Sort array if problem relies on ordering (`3Sum`).',
                'Place `l = 0, r = n - 1` (opposite ends) OR `slow = 0, fast = 0` (in-place filter).',
                'Evaluate current pair/element and advance only the pointer guaranteed not to skip solutions.'
            ],
            pseudocode: `function twoSumSorted(nums, target):
    l = 0, r = len(nums) - 1
    while l < r:
        s = nums[l] + nums[r]
        if s == target: return [l + 1, r + 1]
        if s < target: l += 1
        else: r -= 1`,
            timeComplexity: 'O(N) after sorting (O(N^2) for 3Sum)',
            spaceComplexity: 'O(1) auxiliary space',
            commonMistakes: [
                'Forgetting to skip duplicate values `while l < r && nums[l] == nums[l-1]` inside `3Sum`.',
                'Using opposite-end sum logic on an UNSORTED array.'
            ],
            edgeCases: ['All zeros `[0,0,0,0]` in `3Sum`', 'Non-alphanumeric punctuation in `Valid Palindrome`', 'Height-0 endpoints'],
            whenToUse: ['Sorted pair/triplet targets, symmetric comparisons (palindromes), in-place array partitioning.'],
            approachComparison: 'HashMaps solve Two Sum in O(N) time/space unsorted; Two Pointers achieves O(1) space when input is sorted (or sorting is allowed).'
        }
    }),

    defineTopic({
        slug: 'p1-sliding-window',
        phase: 1,
        sortOrder: 12,
        title: 'Sliding Window Fundamentals',
        level: 'intermediate',
        estimatedHours: 4.5,
        prerequisites: ['p1-two-pointers', 'p0-hashing-basics'],
        summary: 'Fixed-size `[l..r]` windows (`Maximum Average Subarray`) and dynamic expand/shrink variable windows (`Longest Substring Without Repeating Characters`, `Minimum Window Substring`).',
        learningObjectives: [
            'Distinguish Fixed Window (`r - l + 1 === k`) vs Variable Shrinkable Window (`while invalid: shrink l`).',
            'Maintain frequency counts / `formed` counter in O(1) amortized updates per step.',
            'Recognize when Sliding Window FAILS (negative numbers breaking monotonicity!).'
        ],
        completionCriteria: 'Explore Sliding Window in DSA Lab and solve 5 window problems including 1 Hard (`Minimum Window Substring`).',
        revisionCheckpoint: 'Why can `Minimum Size Subarray Sum` use Sliding Window (all positives) whereas `Subarray Sum Equals K` (negatives allowed) CANNOT?',
        dsaLabPath: '/dsa/dsa-sliding-window.html',
        dsaLabLabel: 'Visualize Sliding Window in DSA Lab',
        visualType: 'sliding-window',
        lesson: {
            conceptExplanation: 'Sliding Window maintains a contiguous subarray/substring `[left..right]`. Instead of recalculating from scratch for every start index, expand `right` to include elements and shrink `left` while a condition is violated (or satisfied for minimum-window queries).',
            whyUseful: 'Converts brute-force O(N^2) / O(N^3) contiguous subarray/substring scans into linear O(N) because both `left` and `right` traverse the array at most once.',
            intuition: 'Stretch a rubber band (`right++`) until the window breaks rules (e.g., duplicate character or >K flips). Then snap the left edge (`left++`) forward just until the window becomes valid again!',
            stepByStep: [
                'Initialize `left = 0`, frequency state, and `best`.',
                'Loop `right` from `0` to `n - 1` and incorporate `arr[right]` into window state.',
                'While window condition requires tightening: update `best` (for shortest-window problems) or remove `arr[left]` and `left++` (for longest valid window).',
                'Update `best` once valid.'
            ],
            pseudocode: `function longestUniqueSubstring(s):
    lastSeen = Map()
    left = 0, best = 0
    for right from 0 to len(s) - 1:
        ch = s[right]
        if ch in lastSeen and lastSeen[ch] >= left:
            left = lastSeen[ch] + 1
        lastSeen[ch] = right
        best = max(best, right - left + 1)
    return best`,
            timeComplexity: 'O(N) — each element enters and leaves the window at most once',
            spaceComplexity: 'O(min(N, Alphabet)) for character/frequency tracking',
            commonMistakes: [
                'Forgetting `lastSeen[ch] >= left` so `left` accidentally jumps BACKWARD!',
                'Applying Sliding Window when array contains negative integers (making window sum non-monotonic — use Prefix Sum + HashMap instead).'
            ],
            edgeCases: ['Empty string or `k > len(nums)`', '`t` longer than `s` in Minimum Window Substring', 'All characters identical'],
            whenToUse: ['Contiguous subarrays/substrings with monotonic positive/frequency constraints ("longest/shortest subarray where...").'],
            approachComparison: 'Prefix Sums + HashMap handles arbitrary negative values in subarrays; Sliding Window gives O(1)-to-O(Sigma) space on monotonic conditions.'
        }
    }),

    defineTopic({
        slug: 'p1-linked-lists',
        phase: 1,
        sortOrder: 13,
        title: 'Singly & Doubly Linked Lists',
        level: 'beginner',
        estimatedHours: 4.0,
        prerequisites: ['p0-recursion-basics'],
        summary: 'Pointer rewiring, dummy head sentinels, in-place reversal, deep copy with random pointers, and LRU Cache (HashMap + Doubly Linked List).',
        learningObjectives: [
            'Use a dummy sentinel node (`dummy = new Node(0)`) to eliminate head-edge bugs.',
            'Reverse pointers safely with `prev`, `curr`, and saved `nxt` without dropping nodes.',
            'Combine a HashMap + Doubly Linked List for O(1) `LRU Cache` operations.'
        ],
        completionCriteria: 'Explore Linked List Pointers in DSA Lab and solve Reversal, Merge Lists, Remove Nth From End, and LRU Cache.',
        revisionCheckpoint: 'Draw the exact 4 pointer assignments needed to unlink and move a node to the front of a doubly linked list.',
        dsaLabPath: '/dsa/dsa-linked-list.html',
        dsaLabLabel: 'Visualize Linked List Pointers in DSA Lab',
        visualType: 'linked-list',
        lesson: {
            conceptExplanation: 'Unlike arrays, linked list nodes sit anywhere in memory and link via `.next` (and `.prev`) references. Inserting or deleting given a node reference takes O(1) pointer updates without shifting elements.',
            whyUseful: 'Linked lists sharpen pointer precision and power foundational system primitives like LRU Caches and hash-bucket chains.',
            intuition: 'Before cutting a rope (`curr.next = prev`), ALWAYS grab the next piece first (`nxt = curr.next`) so the rest of the chain does not float away unreachable.',
            stepByStep: [
                'Create `prev = null, curr = head` (or `dummy` node before `head` when head might change).',
                'Save `nxt = curr.next`.',
                'Rewire `curr.next = prev`.',
                'Advance `prev = curr; curr = nxt` until `curr === null`.'
            ],
            pseudocode: `function reverseList(head):
    prev = null, curr = head
    while curr != null:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
            timeComplexity: 'O(N) single traversal; O(1) splice when node handle is known',
            spaceComplexity: 'O(1) iterative pointer rewiring; O(N) recursive stack',
            commonMistakes: [
                'Dereferencing `.next` on `null` without null guard.',
                'Losing reference to remaining nodes by overwriting `curr.next` before saving `nxt`.',
                'Forgetting to update both `head` and `tail` (or dummy boundaries) in Doubly Linked Lists.'
            ],
            edgeCases: ['Empty list (`null`)', 'Single-node list', 'Deleting head node (Nth node from end when `N == length`)'],
            whenToUse: ['O(1) insert/delete at ends/middle with node handle, LRU eviction, memory-fragmented structures.'],
            approachComparison: 'Arrays offer O(1) random indexing and cache locality; Linked Lists offer O(1) arbitrary splicing with known pointers.'
        }
    }),

    defineTopic({
        slug: 'p1-stack-queue',
        phase: 1,
        sortOrder: 14,
        title: 'Stack & Queue Fundamentals',
        level: 'beginner',
        estimatedHours: 3.5,
        prerequisites: ['p1-linked-lists'],
        summary: 'LIFO/FIFO invariants, balanced brackets, auxiliary Min Stack design, expression parsing (RPN & Calculators), and queue-stack duality.',
        learningObjectives: [
            'Model nested scopes (brackets, paths, `decodeString`) cleanly using a LIFO Stack.',
            'Design `Min Stack` supporting O(1) `getMin()` alongside `push`/`pop`.',
            'Implement a FIFO Queue using two Stacks in amortized O(1) time.'
        ],
        completionCriteria: 'Try Stack & Queue simulation in DSA Lab and solve `Valid Parentheses`, `Min Stack`, `RPN`, and `Decode String`.',
        revisionCheckpoint: 'Prove why amortized `pop` on a Two-Stack Queue is O(1) even though one transfer moves N elements.',
        dsaLabPath: '/dsa/dsa-stack-queue.html',
        dsaLabLabel: 'Visualize Stack & Queue in DSA Lab',
        visualType: 'stack-queue',
        lesson: {
            conceptExplanation: 'A Stack enforces Last-In First-Out (LIFO) — matching most-recent-unclosed nesting first. A Queue enforces First-In First-Out (FIFO) — processing items fairly in arrival order.',
            whyUseful: 'Stacks model function calls, parentheses matching, expression evaluators, and DFS; Queues drive BFS level-by-level exploration and task scheduling.',
            intuition: 'For nested encodings like `3[a2[c]]`, push outer counts and partial strings onto stacks whenever hitting `[`, then pop and expand whenever hitting `]`.',
            stepByStep: [
                'Identify whether the problem needs LIFO (match most recent item) or FIFO (oldest waiting item).',
                'Check stack emptiness BEFORE calling `top()` or `pop()`.',
                'At the end, verify the stack is empty for validity problems (`Valid Parentheses`).'
            ],
            pseudocode: `function isValidBrackets(s):
    match = { ')':'(', ']':'[', '}':'{' }
    st = []
    for ch in s:
        if ch not in match: st.push(ch)
        else:
            if empty(st) or st.pop() != match[ch]: return false
    return empty(st)`,
            timeComplexity: 'O(N) — each element pushed and popped at most once',
            spaceComplexity: 'O(N) worst-case stack/queue size',
            commonMistakes: [
                'Calling `stack.pop()` when empty on a stray closing bracket `"]"`.',
                'Returning `true` while unclosed opening brackets remain on stack (`"((("`).'
            ],
            edgeCases: ['Empty input', 'Leading closing bracket', 'Trailing unmatched open bracket', 'Division truncating toward zero in RPN'],
            whenToUse: ['Nested parenthesis/XML/path cleanup, undo histories, BFS queues, O(1) min tracking.'],
            approachComparison: 'Explicit Stacks replace deep recursion cleanly when avoiding call-stack overflow limits.'
        }
    }),

    // ── PHASE 2: PROBLEM-SOLVING PATTERNS ─────────────────────────────────────
    defineTopic({
        slug: 'p2-prefix-sums',
        phase: 2,
        sortOrder: 15,
        title: 'Prefix Sums & Difference Arrays',
        level: 'intermediate',
        estimatedHours: 3.5,
        prerequisites: ['p1-arrays-hashing'],
        summary: '1D & 2D range sum precomputation (`prefix[r+1] - prefix[l]`) and `Prefix Sum + HashMap` for exact/divisible subarray counts.',
        learningObjectives: [
            'Answer O(1) 1D and 2D immutable range sum queries using inclusion-exclusion.',
            'Combine running prefix sums with a HashMap (`count[prefix - k]`) when negative values exist.',
            'Apply modulo prefix congruence `(prefix % k + k) % k` for divisibility problems.'
        ],
        completionCriteria: 'Solve `Subarray Sum Equals K`, `Contiguous Array`, and `Range Sum Query 2D`.',
        revisionCheckpoint: 'Why MUST `prefixFreq.set(0, 1)` be seeded before looping in `Subarray Sum Equals K`?',
        lesson: {
            conceptExplanation: 'A Prefix Sum stores cumulative totals up to each index so any slice sum `[L..R]` equals `P[R+1] - P[L]` in O(1). Pairing `P` with a HashMap solves exact-target subarray sums even when elements are zero or negative.',
            whyUseful: 'Replaces O(N^2) nested range sums cleanly where Sliding Window cannot handle negative integers.',
            intuition: 'If cumulative distance at mile 10 minus cumulative distance at an earlier marker equals `k`, then `earlier = current - k`. Counting past occurrences of `current - k` counts every valid subarray ending right here!',
            stepByStep: [
                'Initialize `prefix = 0` and `freq = Map({ 0: 1 })`.',
                'For each number `x`: update `prefix += x`.',
                'Add `freq.get(prefix - k) || 0` to `totalCount`.',
                'Increment `freq[prefix]` AFTER adding to `totalCount`.'
            ],
            pseudocode: `function subarraySumEqualsK(nums, k):
    freq = Map({ 0: 1 })
    prefix = 0, ans = 0
    for x in nums:
        prefix += x
        ans += freq.get(prefix - k, 0)
        freq[prefix] = freq.get(prefix, 0) + 1
    return ans`,
            timeComplexity: 'O(N) single pass for 1D; O(R*C) build + O(1) query for 2D',
            spaceComplexity: 'O(N) HashMap or O(R*C) 2D table',
            commonMistakes: [
                'Forgetting `freq[0] = 1` (misses subarrays starting at index 0!).',
                'Negative remainder in JS/C++ (`-1 % 5 == -1` instead of `+4`) -> always normalize `(rem % k + k) % k`.'
            ],
            edgeCases: ['`k = 0` with zero elements', 'All negative numbers', 'Subarray starting at index 0'],
            whenToUse: ['Repeated static range sums, exact/divisible subarray counts with negatives/zeros present.'],
            approachComparison: 'Sliding Window fails with negatives; Prefix+Map works with negatives; Segment Trees add mutable point updates in O(log N).'
        }
    }),

    defineTopic({
        slug: 'p2-fast-slow',
        phase: 2,
        sortOrder: 16,
        title: 'Fast & Slow Pointers (Cycle & Midpoint)',
        level: 'intermediate',
        estimatedHours: 3.0,
        prerequisites: ['p1-linked-lists'],
        summary: 'Floyd’s Tortoise & Hare cycle detection, finding cycle entry node mathematically, middle extraction, and implicit array cycles (`Find the Duplicate Number`).',
        learningObjectives: [
            'Locate Linked List midpoint cleanly in one pass without counting nodes.',
            'Detect cycles and prove why resetting one pointer to `head` meets at the cycle entrance.',
            'Recognize implicit `i -> nums[i]` linked lists inside O(1)-space array problems.'
        ],
        completionCriteria: 'Simulate cycle detection in DSA Lab and solve `Linked List Cycle II`, `Reorder List`, and `Find Duplicate Number`.',
        revisionCheckpoint: 'Write the distance equation showing why `slow` from `head` and `slow2` from meeting point collide at cycle entry.',
        dsaLabPath: '/dsa/dsa-linked-list.html',
        dsaLabLabel: 'Visualize Fast & Slow Pointers',
        visualType: 'linked-list',
        lesson: {
            conceptExplanation: 'Two pointers moving at speed 1 (`slow = slow.next`) and speed 2 (`fast = fast.next.next`) reveal midpoints (when `fast` hits end, `slow` is halfway) and cycles (in a loop, `fast` laps `slow` inside one revolution).',
            whyUseful: 'Detects cycles in strictly O(1) space instead of an O(N) visited HashSet.',
            intuition: 'Once `slow` and `fast` meet inside the cycle, resetting one pointer to `head` and stepping BOTH at speed 1 makes them meet cleanly at the exact cycle start node!',
            stepByStep: [
                'Check `if !head || !head.next` safely.',
                'Step `slow = slow.next`, `fast = fast.next.next` while `fast && fast.next`.',
                'If `slow === fast`, reset `ptr = head` and step `ptr` & `slow` by 1 until `ptr === slow`.'
            ],
            pseudocode: `function detectCycleStart(head):
    slow = head, fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            entry = head
            while entry != slow:
                entry = entry.next
                slow = slow.next
            return entry
    return null`,
            timeComplexity: 'O(N) — linear in nodes before cycle + cycle length',
            spaceComplexity: 'O(1) extra memory',
            commonMistakes: [
                'Forgetting `while (fast && fast.next)` causing null crash on `fast.next.next`.',
                'Testing `Find Duplicate Number` with `nums[0]` incorrectly initialized.'
            ],
            edgeCases: ['Empty or 1-node list without cycle', 'Cycle at head (2-node circular list)', '`Happy Number` repeating loops'],
            whenToUse: ['O(1) space cycle detection, linked-list midpoint / folding (`Reorder List`), sequence repetition.'],
            approachComparison: 'HashSet detects cycles trivially in O(N) space; Floyd’s algorithm gives optimal O(1) space.'
        }
    }),

    defineTopic({
        slug: 'p2-bs-answer',
        phase: 2,
        sortOrder: 17,
        title: 'Binary Search on Answer Space',
        level: 'intermediate',
        estimatedHours: 4.5,
        prerequisites: ['p1-binary-search'],
        summary: 'Search a monotonic feasibility range `[minAns..maxAns]` paired with a greedy O(N) `canAchieve(mid)` predicate (`Koko`, `Ship Packages`, `Aggressive Cows`, `Book Allocation`).',
        learningObjectives: [
            'Identify monotonic "minimize the maximum" or "maximize the minimum" problem phrasing.',
            'Write clean `canAchieve(mid)` helper predicates returning true/false in O(N).',
            'Avoid wrong `[lo, hi]` initial bounds (`max(arr)` vs `1`, `sum(arr)` vs `max(arr)`).'
        ],
        completionCriteria: 'Solve `Koko Eating Bananas`, `Ship Packages`, `Aggressive Cows`, and `Split Array Largest Sum`.',
        revisionCheckpoint: 'Distinguish initial `[lo, hi]` for Aggressive Cows (min distance >= 1) vs Ship Packages (min capacity >= max weight).',
        dsaLabPath: '/dsa/dsa-binary-search.html',
        dsaLabLabel: 'Visualize Search Space Partition',
        visualType: 'binary-search',
        lesson: {
            conceptExplanation: 'Binary Search doesn’t require an input array to be sorted — it only requires the ANSWER range `[low..high]` to have a monotonic boundary where values below threshold fail and above succeed (or vice versa).',
            whyUseful: 'Turns seemingly impossible O(N * Range) allocation/scheduling optimization problems into fast O(N log Range).',
            intuition: 'Ask: "If speed `k` succeeds in finishing under H hours, will any speed `> k` also succeed?" Yes! That False->True cliff lets binary search pinpoint the smallest True value.',
            stepByStep: [
                'Establish tightest safe `[lo, hi]` bounds for the answer.',
                'Write `isPossible(candidate)` greedily in O(N).',
                'Binary search `[lo, hi]`: whenever `isPossible(mid)` holds, save `ans = mid` and push toward better side (`hi = mid - 1` for min, `lo = mid + 1` for max).'
            ],
            pseudocode: `function minCapacityToShip(weights, days):
    lo = max(weights), hi = sum(weights), ans = hi
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if daysNeeded(weights, mid) <= days:
            ans = mid; hi = mid - 1
        else:
            lo = mid + 1
    return ans`,
            timeComplexity: 'O(N log(hi - lo))',
            spaceComplexity: 'O(1) auxiliary space',
            commonMistakes: [
                'Setting `lo = 0` when dividing by `mid` (`Koko Eating Bananas`) -> Divide by Zero!',
                'Sorting stall positions forgotten before checking distances (`Aggressive Cows`).'
            ],
            edgeCases: ['Minimum speed 1', '`days == weights.length` -> answer equals `max(weights)`', 'Bouquets impossible (`m * k > n`)'],
            whenToUse: ['Phrases like "Minimize the maximum...", "Maximize the minimum...", or minimum threshold satisfying budget.'],
            approachComparison: 'DP partitions subarrays in O(k * N^2); Binary Search on Answer solves contiguous load balancing in O(N log Sum).'
        }
    }),

    defineTopic({
        slug: 'p2-monotonic-stack',
        phase: 2,
        sortOrder: 18,
        title: 'Monotonic Stack & Monotonic Queue',
        level: 'intermediate',
        estimatedHours: 4.5,
        prerequisites: ['p1-stack-queue', 'p1-sliding-window'],
        summary: 'Maintain increasing/decreasing order to find Next Greater/Smaller Elements in O(N), Largest Rectangle in Histogram, and Sliding Window Maximum (Deque).',
        learningObjectives: [
            'Maintain a strictly increasing/decreasing index stack to find previous/next bounds in O(N).',
            'Compute rectangle widths `(rightBound - leftBound - 1)` in `Largest Rectangle in Histogram`.',
            'Use a monotonic decreasing Deque (`front` = max) for `Sliding Window Maximum`.'
        ],
        completionCriteria: 'Simulate Next Greater Element in DSA Lab and solve `Daily Temperatures`, `Car Fleet`, and `Histogram`.',
        revisionCheckpoint: 'Explain why popping out-of-window front indices AND smaller back indices keeps Monotonic Deque O(N).',
        dsaLabPath: '/dsa/dsa-stack-queue.html',
        dsaLabLabel: 'Visualize Monotonic Stack in DSA Lab',
        visualType: 'stack-queue',
        lesson: {
            conceptExplanation: 'A Monotonic Stack stores indices whose values stay strictly increasing or decreasing. When a new element violates that invariant, every popped index immediately discovers its nearest boundary (`Next Greater` or `Next Smaller`).',
            whyUseful: 'Crushes O(N^2) span, histogram, trapping rain water, and temperature wait-day calculations down to O(N) because every index is pushed once and popped at most once.',
            intuition: 'If today is 80°F, any colder day still waiting on the stack (`73°F`, `75°F`) just found its warmer future day — resolve them immediately and pop them forever!',
            stepByStep: [
                'Keep a stack storing INDICES (not just values, so distances/widths compute easily).',
                'For Next Greater: while `stack` non-empty and `arr[i] > arr[stack.top()]`, pop `idx` and set `ans[idx] = i - idx`.',
                'Push `i` onto the stack.'
            ],
            pseudocode: `function dailyTemperatures(temps):
    ans = array(len(temps), 0)
    st = []   // decreasing stack of indices
    for i from 0 to len(temps) - 1:
        while st and temps[i] > temps[st.top()]:
            prev = st.pop()
            ans[prev] = i - prev
        st.push(i)
    return ans`,
            timeComplexity: 'O(N) amortized — every index enters and exits once',
            spaceComplexity: 'O(N) stack/deque size',
            commonMistakes: [
                'Storing values instead of indices and losing width/distance info.',
                'Forgetting a sentinel height `0` at the end of `Largest Rectangle in Histogram` to flush remaining bars.'
            ],
            edgeCases: ['Strictly descending/ascending inputs', 'Equal elements (`<=` vs `<` determines tie-breaking)', 'Trailing sentinel flush'],
            whenToUse: ['"Next greater/smaller element", span width until obstacle, fixed-window min/max (`Deque`).'],
            approachComparison: 'Brute force nested scan is O(N^2); Segment Tree/Heap query window max in O(N log N); Monotonic Stack/Deque runs in optimal O(N).'
        }
    }),

    defineTopic({
        slug: 'p2-greedy',
        phase: 2,
        sortOrder: 19,
        title: 'Greedy Algorithms & Exchange Arguments',
        level: 'intermediate',
        estimatedHours: 4.0,
        prerequisites: ['p1-sorting'],
        summary: 'Kadane’s subarray reset, reachability frontier (`Jump Game`), circular net-surplus reset (`Gas Station`), and two-pass greedy constraints (`Candy`).',
        learningObjectives: [
            'Distinguish when a greedy choice is globally safe vs when DP is required (e.g., Coin Change).',
            'Apply Kadane’s invariant (`if currSum < 0 reset to 0`) and farthest-reach frontier checks.',
            'Combine forward and backward greedy passes cleanly (`Candy`).'
        ],
        completionCriteria: 'Explore Greedy modules in DSA Lab and solve `Maximum Subarray`, `Jump Game I/II`, and `Gas Station`.',
        revisionCheckpoint: 'Give a counterexample showing why Greedy fails on arbitrary Coin Change (`[1, 3, 4]`, target `6`).',
        dsaLabPath: '/dsa/dsa-activity-selection.html',
        dsaLabLabel: 'Visualize Greedy Selection in DSA Lab',
        visualType: 'greedy',
        lesson: {
            conceptExplanation: 'Greedy algorithms make the locally optimal choice at every step without backtracking, expecting it leads to a global optimum. Always test a small counterexample — if an early choice can hurt future choices asymmetrically, you need DP instead.',
            whyUseful: 'Produces clean O(N) or O(N log N) solutions with O(1) space when optimal substructure holds via an exchange proof.',
            intuition: 'In `Jump Game II`, treat each jump range `[l..r]` like a BFS level: scan inside current range to find `farthest`, then step `jumps++`, `l = r + 1`, `r = farthest`.',
            stepByStep: [
                'Check if sorting or forward frontier tracking unlocks a safe decision.',
                'Test 2–3 tricky counterexamples where locally best choice looks tempting.',
                'Execute single pass or sorted pass updating greedy invariant (`maxReach`, `currSum`, `tank`).'
            ],
            pseudocode: `function canJump(nums):
    farthest = 0
    for i from 0 to len(nums) - 1:
        if i > farthest: return false
        farthest = max(farthest, i + nums[i])
    return true`,
            timeComplexity: 'O(N) linear greedy pass (or O(N log N) if sorting first)',
            spaceComplexity: 'O(1) extra space',
            commonMistakes: [
                'Assuming Greedy works without checking counterexamples (classic Coin Change trap!).',
                'Resetting `maxSubarray` best BEFORE including a negative max when all elements are negative.'
            ],
            edgeCases: ['All negative array in `Maximum Subarray`', 'Single-element `[0]` array in `Jump Game`', 'Total gas < total cost in `Gas Station`'],
            whenToUse: ['Scheduling, maximum reachability, Kadane’s contiguous reset, ratio packing (`Fractional Knapsack`).'],
            approachComparison: 'DP explores all subproblem choices (`O(N^2)` in Jump Game DP) while Greedy collapses reachable horizon in `O(N)`.'
        }
    }),

    defineTopic({
        slug: 'p2-intervals',
        phase: 2,
        sortOrder: 20,
        title: 'Intervals & Sweep-Line Scheduling',
        level: 'intermediate',
        estimatedHours: 3.5,
        prerequisites: ['p2-greedy', 'p1-sorting'],
        summary: 'Sort by start/end coordinate, merge overlapping `[s, e]` intervals, erase minimum overlaps, and count concurrent rooms via event sweep.',
        learningObjectives: [
            'Decide whether to sort intervals by START time (Merge Intervals) or END time (Non-overlapping Intervals / Activity Selection).',
            'Separate start and end arrays (or min-heap of end times) to count peak concurrent rooms.',
            'Handle touching boundaries (`a[1] == b[0]`) according to problem specification.'
        ],
        completionCriteria: 'Solve `Merge Intervals`, `Insert Interval`, `Non-overlapping Intervals`, and `Minimum Platforms`.',
        revisionCheckpoint: 'Explain why `Non-overlapping Intervals` MUST sort by earliest END time instead of earliest start time.',
        dsaLabPath: '/dsa/dsa-activity-selection.html',
        dsaLabLabel: 'Visualize Interval Scheduling in DSA Lab',
        visualType: 'greedy',
        lesson: {
            conceptExplanation: 'Interval problems represent spans `[start, end]`. Sorting puts all overlapping candidates adjacent in O(N log N), leaving either a merge pass (compare `curr.start <= prev.end`) or sweep-line counter (`+1` at start, `-1` at end).',
            whyUseful: 'Calendar availability, CPU scheduling, timeline merging, and meeting-room sizing are classic real-world interview tasks.',
            intuition: 'To fit the maximum non-overlapping meetings (equivalently, drop the FEWEST meetings), always pick the meeting that finishes EARLIEST so the room frees up soonest!',
            stepByStep: [
                'Sort intervals (by `start` for merging, by `end` for greedy selection).',
                'Check overlap condition carefully (`curr[0] <= last[1]` or strictly `<` for meeting rooms).',
                'Merge by `last[1] = max(last[1], curr[1])` or increment removal count.'
            ],
            pseudocode: `function mergeIntervals(intervals):
    sort(intervals by start ascending)
    merged = [intervals[0]]
    for [s, e] in intervals[1..]:
        if s <= merged.last()[1]:
            merged.last()[1] = max(merged.last()[1], e)
        else:
            merged.push([s, e])
    return merged`,
            timeComplexity: 'O(N log N) dominated by sorting',
            spaceComplexity: 'O(N) for output / O(1) extra excluding sort',
            commonMistakes: [
                'Confusing `curr[0] <= prev[1]` (merge `[1,4],[4,5]`) with `<` (two back-to-back meetings `[1,4],[4,5]` do NOT conflict!).',
                'Sorting by `start` on `Non-overlapping Intervals`.'
            ],
            edgeCases: ['One interval fully inside another (`[1,10], [2,5]`) -> must use `max(end)`!', 'Empty input or single interval', 'Touching endpoints `[1,2]` & `[2,3]`'],
            whenToUse: ['Merging ranges, minimum arrows/removals, max simultaneous active events.'],
            approachComparison: 'Sorting end-points gives O(N log N) optimal greedy without building a sweep-line tree.'
        }
    }),

    defineTopic({
        slug: 'p2-backtracking',
        phase: 2,
        sortOrder: 21,
        title: 'Backtracking, Subsets & Subsequences',
        level: 'intermediate',
        estimatedHours: 5.0,
        prerequisites: ['p0-recursion-basics'],
        summary: 'Choose -> Explore -> Unchoose pattern, deduplicating sorted branches (`Subsets II`, `Combination Sum II`), permutations, and grid/N-Queens pruning.',
        learningObjectives: [
            'Model exponential search spaces cleanly with the `choose -> recurse -> undo` state pattern.',
            'Avoid duplicate subsets/combinations cleanly using `if (i > start && nums[i] === nums[i-1]) continue` on sorted arrays.',
            'Maintain O(1) row/col/diagonal/grid visited guards cleanly during recursion.'
        ],
        completionCriteria: 'Inspect Subsets Tree in DSA Lab and solve `Subsets`, `Permutations`, `Combination Sum`, `Word Search`, and `N-Queens`.',
        revisionCheckpoint: 'Compare when a loop passes `i + 1` (Subsets/Comb Sum II) vs `i` (unbounded reuse in Combination Sum I) vs `0..n-1` with `used[]` (Permutations).',
        dsaLabPath: '/dsa/dsa-recursion-backtracking.html',
        dsaLabLabel: 'Visualize Backtracking Tree in DSA Lab',
        visualType: 'recursion',
        lesson: {
            conceptExplanation: 'Backtracking systematically searches all candidate configurations by building a partial choice step by step and immediately abandoning ("pruning") paths once constraints break — restoring state cleanly before trying the next option.',
            whyUseful: 'Powers subsets, permutations, partition enumeration, Sudoku/N-Queens constraint satisfaction, and grid word matching.',
            intuition: 'Think of walking a maze holding a spool of string: walk down a corridor (choose), explore forward (recurse), and if you hit a dead end, rewind back to the junction (unchoose) before trying the right corridor.',
            stepByStep: [
                'Sort input first if duplicates must be skipped cleanly.',
                'Write base condition: record a COPY (`[...path]`) when target/leaf reached.',
                'Loop options, prune invalid/duplicate branches, push choice, recurse, and POP choice cleanly.'
            ],
            pseudocode: `function subsetsBacktrack(nums, start, path, out):
    out.push(copy(path))
    for i from start to len(nums) - 1:
        // skip duplicate at same tree depth (for Subsets II)
        if i > start and nums[i] == nums[i - 1]: continue
        path.push(nums[i])
        subsetsBacktrack(nums, i + 1, path, out)
        path.pop()`,
            timeComplexity: 'O(N * 2^N) for subsets; O(N * N!) for permutations',
            spaceComplexity: 'O(N) recursion stack & path buffer (excluding output)',
            commonMistakes: [
                'Pushing reference `out.push(path)` instead of `out.push([...path])` — all answers end up empty `[]`!',
                'Forgetting to unmark `visited` / restore board cell when returning from a branch.'
            ],
            edgeCases: ['Duplicate elements in input (`[1,2,2]`)', 'Sum exceeding `target` early (prune immediately when sorted)', '1x1 board in `Word Search`'],
            whenToUse: ['Asked for "ALL subsets / combinations / permutations / valid boards" with small constraints (`N <= 20`).'],
            approachComparison: 'Backtracking generates every valid configuration; DP counts or optimizes best value in polynomial time when choices overlap.'
        }
    }),

    defineTopic({
        slug: 'p2-bit-manipulation',
        phase: 2,
        sortOrder: 22,
        title: 'Bit Manipulation & Binary Masks',
        level: 'intermediate',
        estimatedHours: 3.0,
        prerequisites: ['p0-basic-math'],
        summary: 'XOR cancellation (`a ^ a = 0`), Brian Kernighan `n & (n - 1)` lowest-set-bit clearing, bitmasks for subsets, and bit-by-bit construction.',
        learningObjectives: [
            'Use XOR properties cleanly to isolate single unpaired values or missing numbers in O(1) space.',
            'Clear the lowest set bit via `n & (n - 1)` in O(set_bits) steps.',
            'Check, set, clear, and shift bit positions accurately with unsigned right shift `>>>` where needed.'
        ],
        completionCriteria: 'Solve `Single Number`, `Number of 1 Bits`, `Counting Bits`, `Missing Number`, and `Sum of Two Integers`.',
        revisionCheckpoint: 'Trace `Sum of Two Integers` (`a ^ b` sum without carry + `(a & b) << 1` carry loop).',
        lesson: {
            conceptExplanation: 'Computers store integers natively as 32/64 binary bits. Operators `&`, `|`, `^`, `~`, `<<`, `>>` manipulate multiple boolean flags in a single CPU instruction.',
            whyUseful: 'Unlocks O(1) space solutions without HashSets, subset bitmasks (`1 << N`), and bitwise arithmetic problems.',
            intuition: 'Think of `n & (n - 1)`: subtracting 1 flips the rightmost `1` to `0` and turns all trailing `0`s into `1`s. ANDing removes that exact rightmost `1` bit in a single step!',
            stepByStep: [
                'XOR cancels pairs (`x ^ x == 0`, `x ^ 0 == x`).',
                '`n & (n - 1) == 0` tests positive powers of two cleanly (`n > 0`).',
                'Build `Counting Bits` iteratively via `dp[i] = dp[i >> 1] + (i & 1)`.'
            ],
            pseudocode: `function countSetBits(n):
    count = 0
    while n != 0:
        n = n & (n - 1)   // clears lowest set 1-bit
        count += 1
    return count`,
            timeComplexity: 'O(1) fixed-width (32 bits) or O(N) for bit-DP sequences',
            spaceComplexity: 'O(1) extra space',
            commonMistakes: [
                'Operator precedence traps: `x & 1 == 0` evaluates `1 == 0` first in C++/Java/JS — ALWAYS parenthesize `(x & 1) == 0`!',
                'Using signed `>>` instead of unsigned `>>>` on negative 32-bit integers.'
            ],
            edgeCases: ['Negative numbers (`Sum of Two Integers`, `Number of 1 Bits`)', '`n = 0` power-of-two test (`n > 0` check required)', 'Signed integer overflow when shifting `1 << 31`'],
            whenToUse: ['Single non-duplicate among pairs/triplets, small set bitmasks (`N <= 20`), parity/power-of-two checks.'],
            approachComparison: 'Counting bits via `dp[i] = dp[i & (i-1)] + 1` improves per-element O(log V) scanning down to pure O(N).'
        }
    }),

    // ── PHASE 3: ADVANCED DATA STRUCTURES ─────────────────────────────────────
    defineTopic({
        slug: 'p3-binary-trees',
        phase: 3,
        sortOrder: 23,
        title: 'Binary Trees & DFS/BFS Traversals',
        level: 'intermediate',
        estimatedHours: 5.0,
        prerequisites: ['p1-stack-queue', 'p2-backtracking'],
        summary: 'Pre/In/Postorder DFS recursion, Level-Order BFS Queue, Height & Diameter bottom-up postorder, Lowest Common Ancestor, and Serialize/Deserialize.',
        learningObjectives: [
            'Combine returned child info cleanly in Postorder DFS (`height`, `diameter`, `balanced`, `maxPathSum`).',
            'Process tree levels cleanly using `size = queue.length` inside Level-Order BFS.',
            'Compute Lowest Common Ancestor (LCA) and reconstruct trees from Preorder + Inorder.'
        ],
        completionCriteria: 'Explore Tree Traversals in DSA Lab and solve 6 problems spanning Easy/Medium/Hard (`Max Path Sum` or `Serialize Tree`).',
        revisionCheckpoint: 'Distinguish what a recursive helper RETURNS (single max branch upward) vs what it UPDATES globally (`diameter` / `maxPathSum` V-turn!).',
        dsaLabPath: '/dsa/dsa-tree-traversals.html',
        dsaLabLabel: 'Visualize Tree Traversals in DSA Lab',
        visualType: 'tree',
        lesson: {
            conceptExplanation: 'Every Binary Tree node links to `left` and `right` subtrees — naturally matching recursive tree contracts (`solve(node)`). DFS goes deep down a branch first; BFS visits breadth level-by-level via a Queue.',
            whyUseful: 'Trees form the gateway to BSTs, Heaps, Tries, Segment Trees, Recursion DP, and Graph DFS.',
            intuition: 'For `Diameter` or `Max Path Sum`, a path can turn through `node` (`left + right + val`) for the global answer, while only ONE branch (`node.val + max(left, right)`) can continue upward to its parent!',
            stepByStep: [
                'Handle `if (!node) return baseValue` (e.g. `0` for height, `null` for LCA).',
                'Recurse `left` and `right` subtrees cleanly.',
                'Combine left & right results for global state AND return parent-usable branch value.'
            ],
            pseudocode: `function diameterOfBinaryTree(root):
    best = 0
    function height(node):
        if not node: return 0
        lh = height(node.left)
        rh = height(node.right)
        best = max(best, lh + rh)
        return 1 + max(lh, rh)
    height(root)
    return best`,
            timeComplexity: 'O(N) visiting each node once',
            spaceComplexity: 'O(H) recursion stack / O(W) BFS queue width (`H = N` skewed, `log N` balanced)',
            commonMistakes: [
                'Returning `lh + rh` up to the parent instead of `1 + max(lh, rh)`!',
                'Checking `Balanced Tree` top-down calling `height()` repeatedly -> O(N^2) instead of O(N) bottom-up (`-1` sentinel).'
            ],
            edgeCases: ['Empty tree (`root = null`)', 'Single-node tree', 'Negative node values in `Binary Tree Maximum Path Sum` (`max(0, gain)`)'],
            whenToUse: ['Hierarchical relationships, subtree aggregation, level-by-level views, expression ASTs.'],
            approachComparison: 'Bottom-up postorder computes height/balance/diameter in O(N) vs naive top-down O(N^2).'
        }
    }),

    defineTopic({
        slug: 'p3-bst',
        phase: 3,
        sortOrder: 24,
        title: 'Binary Search Trees (BST)',
        level: 'intermediate',
        estimatedHours: 3.5,
        prerequisites: ['p3-binary-trees', 'p1-binary-search'],
        summary: 'Strict `[min, max]` range bounds (`Validate BST`), sorted inorder property (`Kth Smallest`), BST split point (`LCA`), and node insertion/deletion.',
        learningObjectives: [
            'Validate BST invariants by passing `(low, high)` ancestor bounds rather than checking only immediate children.',
            'Recover Kth smallest element via Inorder DFS in O(H + K) time.',
            'Exploit ordered values to locate BST Lowest Common Ancestor in O(H) time and O(1) space.'
        ],
        completionCriteria: 'Practice BST validation/search in DSA Lab and solve `Validate BST`, `Kth Smallest`, `LCA of BST`, and `Delete Node`.',
        revisionCheckpoint: 'Give an invalid BST counterexample where every node obeys `left < root < right` locally yet fails globally!',
        dsaLabPath: '/dsa/dsa-tree-traversals.html',
        dsaLabLabel: 'Visualize BST Inorder & Search',
        visualType: 'tree',
        lesson: {
            conceptExplanation: 'A Binary Search Tree enforces an ordering invariant: EVERY value in the left subtree is strictly smaller than `node.val`, and EVERY value in the right subtree is strictly larger. Consequently, Inorder Traversal produces sorted order.',
            whyUseful: 'Supports O(log N) balanced search, predecessor/successor queries, range filtering, and ordered iteration.',
            intuition: 'Checking only `node.left.val < node.val < node.right.val` misses traps like `root=5 -> right=6 -> left=3` (3 violates `root=5`!). Passing `(minBound, maxBound)` catches it immediately.',
            stepByStep: [
                'Pass `(minVal = -Infinity, maxVal = +Infinity)` downward in `isValidBST`.',
                'Verify `minVal < node.val < maxVal`.',
                'Recurse left with `(minVal, node.val)` and right with `(node.val, maxVal)`.'
            ],
            pseudocode: `function validateBST(node, low, high):
    if not node: return true
    if not (low < node.val < high): return false
    return validateBST(node.left, low, node.val) and validateBST(node.right, node.val, high)`,
            timeComplexity: 'O(N) validation; O(H) search/LCA/insert/delete',
            spaceComplexity: 'O(H) recursion stack (`O(1)` iterative LCA)',
            commonMistakes: [
                'Validating BST using only immediate children (`node.left.val < node.val`).',
                'Using 32-bit `INT_MIN`/`INT_MAX` sentinels when a valid tree contains `-2^31` or `2^31 - 1`.'
            ],
            edgeCases: ['Node value equal to `INT_MIN`/`INT_MAX`', 'Deleting a BST node with TWO children (replace with inorder successor)', 'Degenerate skewed BST (`H = N`)'],
            whenToUse: ['Sorted dynamic keys, predecessor/successor lookups, fast LCA when node values are ordered.'],
            approachComparison: 'Plain Binary Tree LCA searches both subtrees (O(N)); BST LCA routes straight left/right along one path (O(H)).'
        }
    }),

    defineTopic({
        slug: 'p3-heaps',
        phase: 3,
        sortOrder: 25,
        title: 'Heaps, Priority Queues & Two-Heaps',
        level: 'intermediate',
        estimatedHours: 4.5,
        prerequisites: ['p3-binary-trees'],
        summary: 'Complete binary tree heap invariant (`parent <= child`), O(N) heapify, Top-K streaming (`Kth Largest`), greedy task cooldowns, and streaming median via MaxHeap + MinHeap.',
        learningObjectives: [
            'Understand array-backed binary heap indexing (`parent = (i-1)>>1`, `left = 2i+1`, `right = 2i+2`).',
            'Maintain a size-K Min-Heap to track the Top-K largest items in O(N log K) time, O(K) space.',
            'Balance a Max-Heap (lower half) and Min-Heap (upper half) for O(log N) `Median from Data Stream`.'
        ],
        completionCriteria: 'Run Heap Insert/Extract in DSA Lab and solve `Kth Largest Element`, `Task Scheduler`, `Merge K Lists`, and `Find Median`.',
        revisionCheckpoint: 'Why keep a MIN-heap of size K (not a Max-heap) when searching for the Kth LARGEST element?',
        dsaLabPath: '/dsa/dsa-heap.html',
        dsaLabLabel: 'Visualize Binary Heap in DSA Lab',
        visualType: 'heap',
        lesson: {
            conceptExplanation: 'A Binary Heap is a complete binary tree stored compactly in an array where every parent dominates its children (Min-Heap puts global minimum at root `heap[0]`). `push` bubbles up in O(log N); `pop` moves last element to root and sinks down in O(log N).',
            whyUseful: 'Drives Top-K streaming, Dijkstra’s shortest path, Prim’s MST, event simulation, and dynamic median maintenance.',
            intuition: 'For Kth Largest, imagine a VIP club of size K: keep a MIN-heap so the weak gatekeeper sits right at the door (`heap[0]`). Anyone weaker than the gatekeeper is rejected; anyone stronger kicks the gatekeeper out!',
            stepByStep: [
                'Push value into heap (`append` + `bubbleUp`).',
                'In Top-K streaming, if `heap.size > k`, immediately `pop()` the smallest.',
                'In Two-Heaps median: balance sizes (`len(low) >= len(high)` by at most 1) AND ordering (`low.top <= high.top`).'
            ],
            pseudocode: `function medianTwoHeapsAdd(num):
    lowMaxHeap.push(num)
    highMinHeap.push(lowMaxHeap.pop())
    if highMinHeap.size() > lowMaxHeap.size():
        lowMaxHeap.push(highMinHeap.pop())`,
            timeComplexity: 'O(log N) push/pop; O(N) bottom-up buildHeap; O(N log K) Top-K',
            spaceComplexity: 'O(K) for Top-K streaming; O(N) for Two-Heaps / Merge K Lists',
            commonMistakes: [
                'Using Python/Java default Min-Heap without negating/custom comparator when a Max-Heap is needed.',
                'Forgetting to maintain size balance in Two-Heaps before computing median.'
            ],
            edgeCases: ['K == 1 or K == N', 'Duplicate values inside stream', 'Empty lists mixed into `Merge k Sorted Lists`'],
            whenToUse: ['Repeatedly extracting current min/max dynamically as new elements arrive, Top-K queries, merging K sorted streams.'],
            approachComparison: 'Sorting a stream takes O(N log N) EVERY insertion; Heap gives O(log N) incremental min/max retrieval.'
        }
    }),

    defineTopic({
        slug: 'p3-tries',
        phase: 3,
        sortOrder: 26,
        title: 'Tries (Prefix Trees)',
        level: 'intermediate',
        estimatedHours: 3.0,
        prerequisites: ['p1-strings', 'p3-binary-trees'],
        summary: 'Prefix tree structure (`children[26]`, `isEndOfWord`), O(L) prefix search, wildcard `.` DFS branching, and `Word Search II` grid pruning.',
        learningObjectives: [
            'Implement `insert`, `search`, and `startsWith` in O(wordLength) time.',
            'Combine DFS + Trie nodes for `.` wildcard search and 2D board multi-word search.',
            'Prune matched leaf branches in `Word Search II` to avoid TLE.'
        ],
        completionCriteria: 'Solve `Implement Trie`, `Add and Search Words`, and `Word Search II`.',
        revisionCheckpoint: 'Why is `Word Search II` drastically faster with a Trie than looping `Word Search I` per word?',
        lesson: {
            conceptExplanation: 'A Trie shares common string prefixes along tree edges: each node represents a prefix and holds child links per character plus an `isWord` flag.',
            whyUseful: 'Supports instant autocomplete prefix queries (`startsWith`) and allows searching hundreds of dictionary words simultaneously in ONE grid DFS.',
            intuition: 'Checking `"apple"` and `"apply"` in a HashSet hashes two full strings; a Trie walks `a -> p -> p -> l` ONCE and branches at the last character!',
            stepByStep: [
                'Define `TrieNode { children: Map/Array(26), isEnd: false }`.',
                'To insert/search, walk characters from root node (`curr = curr.children[ch]`).',
                'Handle `.` wildcard by recursively trying ALL existing child branches at that depth.'
            ],
            pseudocode: `class Trie:
    insert(word):
        node = root
        for ch in word:
            if ch not in node.next: node.next[ch] = TrieNode()
            node = node.next[ch]
        node.isEnd = true`,
            timeComplexity: 'O(L) per insert/search/prefix where L is word length',
            spaceComplexity: 'O(Sum of unique prefix nodes * Alphabet)',
            commonMistakes: [
                'Returning `true` in `search(word)` without checking `node.isEnd` (confusing prefix with full word!).',
                'Re-matching the same discovered word infinitely on large boards in `Word Search II`.'
            ],
            edgeCases: ['One word is a strict prefix of another (`"app"` and `"apple"`)', 'Repeated words in dictionary board', 'Multiple wildcards `"..."`'],
            whenToUse: ['Autocomplete, dictionary prefix checks, multi-word board search, XOR bit tries.'],
            approachComparison: 'HashSet checks full strings in O(L) but cannot answer `startsWith(prefix)` or abort invalid grid prefixes early like a Trie.'
        }
    }),

    defineTopic({
        slug: 'p3-graphs',
        phase: 3,
        sortOrder: 27,
        title: 'Graphs & Grid Traversals (BFS / DFS)',
        level: 'intermediate',
        estimatedHours: 5.5,
        prerequisites: ['p3-binary-trees', 'p1-stack-queue'],
        summary: 'Adjacency list vs 4-directional grid implicit graphs, visited cycle safety, Multi-Source BFS (`Rotting Oranges`), connected components, bipartite 2-coloring, and Word Ladder BFS.',
        learningObjectives: [
            'Model edge lists into adjacency lists cleanly and guard cycles with a `visited` set.',
            'Apply Multi-Source BFS by seeding ALL initial sources into the queue at step 0.',
            'Prove unweighted shortest path optimality using level-by-level BFS.'
        ],
        completionCriteria: 'Explore DFS Applications in DSA Lab and solve `Number of Islands`, `Rotting Oranges`, `Clone Graph`, and `Word Ladder`.',
        revisionCheckpoint: 'Why MUST BFS mark cells `visited` WHEN PUSHING to the queue instead of AFTER popping?',
        dsaLabPath: '/dsa/dsa-dfs-applications.html',
        dsaLabLabel: 'Visualize Graph DFS & Components',
        visualType: 'graph-dfs',
        lesson: {
            conceptExplanation: 'Graphs generalize trees cleanly to arbitrary node connections (cycles, disconnected islands, directed/undirected edges). A `visited` marker prevents infinite loops around cycles.',
            whyUseful: 'Unlocks connectivity checks, grid flood-fills, unweighted shortest steps (`BFS`), graph cloning, and reachability flows.',
            intuition: 'Multi-Source BFS (`Rotting Oranges`, `01 Matrix`): instead of running separate BFS from every orange, push ALL rotten oranges into the queue at minute `0` so waves expand outward together!',
            stepByStep: [
                'Build adjacency list (or 4-dir offsets `[1,0],[-1,0],[0,1],[0,-1]` on grid).',
                'Maintain `visited` state cleanly (mark BEFORE enqueuing in BFS!).',
                'Track BFS queue level length to measure exact minimum minutes/steps.'
            ],
            pseudocode: `function bfsShortestSteps(start, graph):
    q = Queue([start]), visited = Set([start]), steps = 0
    while q not empty:
        for _ from 1 to q.size():
            u = q.pop()
            for v in graph[u]:
                if v not in visited:
                    visited.add(v); q.push(v)
        steps += 1`,
            timeComplexity: 'O(V + E) for adjacency lists; O(R * C) for 2D grids',
            spaceComplexity: 'O(V + E) graph storage + O(V) visited/queue/recursion stack',
            commonMistakes: [
                'Marking `visited` AFTER popping in BFS — allows duplicate nodes to flood the queue exponentially!',
                'Mutating `grid` in `Flood Fill` when `newColor === oldColor` without early return -> infinite recursion!'
            ],
            edgeCases: ['Disconnected graphs (`0` edges or multiple components)', 'Empty grid or 0 fresh oranges', 'Self-loops / duplicate edges'],
            whenToUse: ['Connectivity ("islands/components"), minimum unweighted hops ("shortest steps"), cycle/bipartite detection.'],
            approachComparison: 'DFS uses less queue overhead for reachability/cloning; BFS is strictly required for shortest unweighted paths.'
        }
    }),

    defineTopic({
        slug: 'p3-topo-sort',
        phase: 3,
        sortOrder: 28,
        title: 'Topological Sorting & DAG Ordering',
        level: 'intermediate',
        estimatedHours: 4.0,
        prerequisites: ['p3-graphs'],
        summary: 'Kahn’s BFS algorithm via `inDegree == 0` queue, DFS 3-color cycle detection (`unvisited / visiting / visited`), and dependency resolution (`Course Schedule`, `Alien Dictionary`).',
        learningObjectives: [
            'Build directed prerequisite graphs + `inDegree` counts cleanly.',
            'Detect cycles in directed graphs accurately (Kahn count `< V` OR DFS back-edge to `visiting` node).',
            'Reconstruct valid dependency ordering for build schedules and alien dictionaries.'
        ],
        completionCriteria: 'Explore Topological Sort in DSA Lab (`dsa-dfs-applications.html`) and solve `Course Schedule I & II` + `Alien Dictionary`.',
        revisionCheckpoint: 'Why does undirected cycle detection (only skipping `parent`) FAIL on directed graphs (`Course Schedule`)?',
        dsaLabPath: '/dsa/dsa-dfs-applications.html',
        dsaLabLabel: 'Visualize Topological Sort in DSA Lab',
        visualType: 'graph-dfs',
        lesson: {
            conceptExplanation: 'Topological Sort orders vertices in a Directed Acyclic Graph (DAG) so for every edge `u -> v`, `u` appears before `v`. If the graph has ANY directed cycle, no topological ordering exists.',
            whyUseful: 'Solves course prerequisites, package dependency installers, build pipelines, and safe-state pruning.',
            intuition: 'Kahn’s Algorithm: find tasks with ZERO remaining prerequisites (`inDegree[u] == 0`), complete them in a Queue, and cross them off each downstream neighbor’s dependency counter!',
            stepByStep: [
                'Build directed adjacency list `prereq -> nextCourse` and `inDegree[nextCourse]++`.',
                'Push every vertex with `inDegree[u] === 0` into Queue.',
                'Pop `u`, append to `order`, decrement `inDegree[v]` for neighbors; enqueue when `inDegree[v] === 0`.',
                'Cycle exists iff `order.length < numVertices`.'
            ],
            pseudocode: `function kahnTopoSort(V, edges):
    adj = list of V lists; deg = array(V, 0)
    for (u, v) in edges: adj[u].push(v); deg[v] += 1
    q = all i where deg[i] == 0
    order = []
    while q not empty:
        u = q.pop(); order.push(u)
        for v in adj[u]:
            deg[v] -= 1
            if deg[v] == 0: q.push(v)
    return len(order) == V ? order : []`,
            timeComplexity: 'O(V + E)',
            spaceComplexity: 'O(V + E)',
            commonMistakes: [
                'Reversing edge direction `[course, prereq]` -> edge must go `prereq -> course`!',
                'In `Alien Dictionary`, failing to handle invalid prefix trap `["abc", "ab"]`.'
            ],
            edgeCases: ['Disconnected DAG components (`V` courses with 0 prerequisites)', 'Self-loop `[0, 0]`', 'Duplicate edges in input'],
            whenToUse: ['Dependency ordering, prerequisite feasibility, detecting directed cycles cleanly.'],
            approachComparison: 'Kahn’s BFS produces valid order left-to-right cleanly and finds cycles naturally; 3-state DFS excels on postorder path safety (`Eventual Safe States`).'
        }
    }),

    defineTopic({
        slug: 'p3-dsu',
        phase: 3,
        sortOrder: 29,
        title: 'Disjoint Set Union (DSU) & Minimum Spanning Trees',
        level: 'advanced',
        estimatedHours: 4.5,
        prerequisites: ['p3-graphs', 'p2-greedy'],
        summary: 'Path compression `find(x)` + union-by-rank/size (`O(alpha(N)) ~ O(1)`), dynamic connectivity (`Redundant Connection`, `Accounts Merge`), Kruskal’s MST, and Prim’s MST.',
        learningObjectives: [
            'Implement Union-Find with BOTH path compression and union by rank/size cleanly.',
            'Detect cycles incrementally edge-by-edge as connections arrive.',
            'Contrast Kruskal’s MST (sort edges + DSU) vs Prim’s MST (Min-Heap growing from root).'
        ],
        completionCriteria: 'Explore Kruskal’s & Prim’s MST in DSA Lab and solve `Redundant Connection`, `Accounts Merge`, and `Min Cost to Connect All Points`.',
        revisionCheckpoint: 'What two conditions define when an undirected graph of `N` vertices forms a valid Tree (`N - 1` edges + single component / acyclic)?',
        dsaLabPath: '/dsa/dsa-kruskal-algo.html',
        dsaLabLabel: 'Visualize Kruskal MST & DSU in DSA Lab',
        visualType: 'kruskal',
        lesson: {
            conceptExplanation: 'Disjoint Set Union tracks partitioned equivalence classes supporting near-O(1) `find(x)` (representative root) and `union(a, b)` (merge sets). Path compression flattens trees during `find`, while rank/size attaches shorter trees beneath taller roots.',
            whyUseful: 'Powers Kruskal’s Minimum Spanning Tree, dynamic network connectivity, cycle detection in undirected graphs, and account merging.',
            intuition: 'Every connected club elects one leader (`parent[leader] == leader`). To check if Alice and Bob are already friends (`Redundant Connection`), compare `find(Alice) === find(Bob)`!',
            stepByStep: [
                'Initialize `parent[i] = i` and `size[i] = 1` for all `0..N-1`.',
                'Implement `find(x)`: compress path `parent[x] = find(parent[x])` recursively.',
                'In `union(a, b)`: find roots `ra, rb`; if equal return `false` (cycle!); else attach smaller into larger and return `true`.'
            ],
            pseudocode: `class DSU:
    find(x):
        if parent[x] != x: parent[x] = find(parent[x])
        return parent[x]
    union(a, b):
        ra = find(a), rb = find(b)
        if ra == rb: return false
        if rank[ra] < rank[rb]: swap(ra, rb)
        parent[rb] = ra
        if rank[ra] == rank[rb]: rank[ra] += 1
        return true`,
            timeComplexity: 'O(alpha(N)) ~ O(1) amortized per operation; Kruskal MST O(E log E)',
            spaceComplexity: 'O(N) parent & rank arrays',
            commonMistakes: [
                'Comparing `parent[a] == parent[b]` directly instead of `find(a) == find(b)`!',
                'Using 1-based vertex indexing without sizing `parent` to `N + 1` (`Redundant Connection`).'
            ],
            edgeCases: ['Dense complete graphs (Prim’s O(V^2) beats Kruskal’s O(E log E))', '1-indexed vs 0-indexed node labels', 'Disconnected forest requiring component counts'],
            whenToUse: ['Dynamic edge additions creating/merging connected components, Kruskal MST, equivalence grouping (`Accounts Merge`).'],
            approachComparison: 'Use DFS/BFS for static graph snapshots; use DSU when edges arrive incrementally or when building Kruskal’s MST.'
        }
    }),

    defineTopic({
        slug: 'p3-shortest-paths',
        phase: 3,
        sortOrder: 30,
        title: 'Shortest Path Algorithms (Dijkstra, Bellman-Ford, 0-1 BFS)',
        level: 'advanced',
        estimatedHours: 5.0,
        prerequisites: ['p3-graphs', 'p3-heaps'],
        summary: 'Priority-Queue Dijkstra (`O((V+E) log V)`), relaxing edges carefully under hop budgets (`K Stops` / Bellman-Ford `V-1` passes), and binary/effort grid paths.',
        learningObjectives: [
            'Implement Min-Heap Dijkstra cleanly with stale-entry skip check (`if (d > dist[u]) continue`).',
            'Understand why Dijkstra fails on negative edge weights and switch to Bellman-Ford.',
            'Handle multi-constraint shortest paths (`(cost, node, stops)`) correctly.'
        ],
        completionCriteria: 'Explore Dijkstra’s Algorithm in DSA Lab and solve `Network Delay Time`, `Cheapest Flights Within K Stops`, and `Path With Minimum Effort`.',
        revisionCheckpoint: 'Why MUST `Cheapest Flights Within K Stops` copy `prices` per Bellman-Ford level (or key BFS state by stops) rather than plain visited[]?',
        dsaLabPath: '/dsa/dsa-dijkstra-algo.html',
        dsaLabLabel: 'Visualize Dijkstra Shortest Path in DSA Lab',
        visualType: 'dijkstra',
        lesson: {
            conceptExplanation: 'When graph edges carry weights (latency, cost, elevation effort), plain BFS no longer finds the lightest path. Dijkstra greedily pops the closest unfinalized node via Min-Heap and relaxes outgoing edges.',
            whyUseful: 'Essential for routing networks, weighted grids (`Swim in Rising Water`), and bounded-stop flight planning.',
            intuition: 'With only non-negative edge weights, once the shortest known node `u` is popped from the Min-Heap, no detour through farther nodes can ever reduce its distance!',
            stepByStep: [
                'Set `dist[] = Infinity`, `dist[src] = 0`, push `(0, src)` to Min-Heap.',
                'Pop `(d, u)`. If `d > dist[u]`, skip stale entry!',
                'For each edge `(u -> v, w)`: if `d + w < dist[v]`, update `dist[v] = d + w` and push `(dist[v], v)`.'
            ],
            pseudocode: `function dijkstra(n, adj, src):
    dist = array(n, INF); dist[src] = 0
    pq = MinHeap([(0, src)])
    while pq not empty:
        (d, u) = pq.pop()
        if d > dist[u]: continue
        for (v, w) in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                pq.push((dist[v], v))
    return dist`,
            timeComplexity: 'O((V + E) log V) Dijkstra; O(V * E) Bellman-Ford',
            spaceComplexity: 'O(V + E)',
            commonMistakes: [
                'Omitting `if (d > dist[u]) continue`, causing unnecessary re-expansions.',
                'Using plain Dijkstra `dist[node]` when a stop-count limit (`K stops`) means a pricier shorter-stop route might be valid while a cheaper long route fails!'
            ],
            edgeCases: ['Unreachable target (`Infinity` -> return `-1`)', 'Negative weights / negative cycles (use Bellman-Ford!)', 'Zero-weight edges'],
            whenToUse: ['Minimum weighted cost (`>= 0`) -> Dijkstra; negative edges or exact `K` step limits -> Bellman-Ford / BFS.'],
            approachComparison: 'BFS works for unit weights (`O(V+E)`); 0-1 BFS handles `{0,1}` weights with a Deque (`O(V+E)`); Dijkstra handles arbitrary non-negative weights; Bellman-Ford handles negative edges.'
        }
    }),

    // ── PHASE 4: ADVANCED ALGORITHMS ──────────────────────────────────────────
    defineTopic({
        slug: 'p4-dp-1d',
        phase: 4,
        sortOrder: 31,
        title: '1D Dynamic Programming Fundamentals',
        level: 'intermediate',
        estimatedHours: 4.5,
        prerequisites: ['p0-recursion-basics', 'p2-prefix-sums'],
        summary: 'From recursive decision tree -> Top-Down Memoization -> Bottom-Up Tabulation -> O(1) Space Optimization (`Climbing Stairs`, `House Robber`, `Decode Ways`).',
        learningObjectives: [
            'Define exact 1D DP state `dp[i]` and its recurrence relation before writing loops.',
            'Eliminate redundant recursive branching via memoization or iterative tabulation.',
            'Compress `dp[i]` depending only on `dp[i-1]` and `dp[i-2]` down to two O(1) variables.'
        ],
        completionCriteria: 'Solve `Climbing Stairs`, `House Robber I & II`, `Decode Ways`, and `Max Product Subarray`.',
        revisionCheckpoint: 'How does `House Robber II` (circular street) reduce cleanly to two calls to `House Robber I`?',
        lesson: {
            conceptExplanation: 'Dynamic Programming optimizes recursive problems possessing overlapping subproblems and optimal substructure by storing solved sub-results instead of recomputing them exponentially.',
            whyUseful: '1D DP trains state formulation cleanly — once state meaning and base cases are right, transitions write themselves.',
            intuition: 'At house `i`, you have just two choices: skip house `i` (`dp[i-1]`), OR rob house `i` plus the best up to two houses back (`nums[i] + dp[i-2]`). Take `max`!',
            stepByStep: [
                '1. Define state clearly in English (`dp[i] = max loot from houses 0..i`).',
                '2. Write transition (`dp[i] = max(dp[i-1], nums[i] + dp[i-2])`).',
                '3. Set base cases (`dp[0]`, `dp[1]`).',
                '4. Optimize space with `prev2, prev1`.'
            ],
            pseudocode: `function robLinear(nums):
    prev2 = 0, prev1 = 0
    for x in nums:
        best = max(prev1, prev2 + x)
        prev2 = prev1
        prev1 = best
    return prev1`,
            timeComplexity: 'O(N) single pass',
            spaceComplexity: 'O(1) after rolling-variable compression (O(N) naive table)',
            commonMistakes: [
                'Failing to reset or track BOTH `maxProd` and `minProd` in `Maximum Product Subarray` (two negatives flip sign into a massive positive!).',
                'Mis-handling `"0"` in `Decode Ways` (`"0"` alone has 0 decodings!).'
            ],
            edgeCases: ['Array of length 1 in `House Robber II`', 'Leading/embedded `"0"` in `Decode Ways`', 'Negative zero / negative chains in `Max Product Subarray`'],
            whenToUse: ['Counting ways or optimizing max/min over sequential prefixes where greedy fails.'],
            approachComparison: 'Memoization matches top-down recursion intuitively; Tabulation eliminates recursion stack overhead and enables O(1) space optimization.'
        }
    }),

    defineTopic({
        slug: 'p4-dp-knapsack',
        phase: 4,
        sortOrder: 32,
        title: 'Knapsack, Subset & Subsequence DP',
        level: 'advanced',
        estimatedHours: 5.5,
        prerequisites: ['p4-dp-1d', 'p2-backtracking'],
        summary: 'Pick/Skip `0/1` vs Unbounded `Coin Change` capacity transitions, loop direction rules in 1D compression, `Partition Equal Subset Sum`, and O(N log N) Longest Increasing Subsequence.',
        learningObjectives: [
            'Distinguish 0/1 Knapsack (iterate capacity BACKWARD `W -> wt`) from Unbounded Knapsack (iterate FORWARD `wt -> W`).',
            'Reduce Subset Sum / Target Sum cleanly into 1D boolean/count arrays.',
            'Understand both O(N^2) DP and O(N log N) patience-sorting Binary Search for LIS.'
        ],
        completionCriteria: 'Explore 0/1 Knapsack DP Matrix in DSA Lab and solve `Partition Equal Subset Sum`, `Coin Change I & II`, and `LIS`.',
        revisionCheckpoint: 'Why does `Coin Change II` (combinations) loop `coin` OUTER and `amt` INNER, whereas permutation count swaps loop order?',
        dsaLabPath: '/dsa/dsa-0-1-knapsack_dp.html',
        dsaLabLabel: 'Visualize 0/1 Knapsack DP Table',
        visualType: 'dp-table',
        lesson: {
            conceptExplanation: 'Choice/Knapsack DP decides for each item whether to include it (once in 0/1, repeatedly in Unbounded) within a budget or target sum. Subsequence DP tracks best ending state across earlier indices.',
            whyUseful: 'Appears across resource budgeting, coin denominations, rod cutting, subset partitioning, and target expression counting.',
            intuition: 'When compressing `0/1 Knapsack` to 1D `dp[w]`, looping `w` BACKWARD guarantees you read `dp[w - wt]` from the PREVIOUS item’s row — never accidentally picking the same item twice!',
            stepByStep: [
                'Verify whether items can be reused (`Unbounded`) or used once (`0/1`).',
                'Check if sum feasibility (`sum % 2 == 1` immediately returns `false` in Equal Partition).',
                'Loop capacity backward for `0/1`, forward for `Unbounded`.'
            ],
            pseudocode: `function coinChangeMinCoins(coins, amount):
    dp = array(amount + 1, INF); dp[0] = 0
    for amt from 1 to amount:
        for c in coins:
            if amt >= c:
                dp[amt] = min(dp[amt], 1 + dp[amt - c])
    return dp[amount] == INF ? -1 : dp[amount]`,
            timeComplexity: 'O(N * Target) knapsack; O(N log N) optimal LIS',
            spaceComplexity: 'O(Target) 1D rolled DP table',
            commonMistakes: [
                'Looping capacity forward in 0/1 Subset Sum -> uses the same number multiple times!',
                'Using `amount + 1` sentinel carelessly and forgetting overflow checks.'
            ],
            edgeCases: ['`amount = 0` returns `0` coins / `1` way', 'Odd total sum in `Partition Equal Subset Sum`', 'Large negative/out-of-range targets in `Target Sum`'],
            whenToUse: ['Pick/skip items under weight/sum capacity, subset partitioning, longest increasing chains.'],
            approachComparison: 'O(N * Target) pseudo-polynomial DP beats O(2^N) backtracking whenever target capacity is bounded.'
        }
    }),

    defineTopic({
        slug: 'p4-dp-grid',
        phase: 4,
        sortOrder: 33,
        title: 'Grid DP & Path Optimization',
        level: 'intermediate',
        estimatedHours: 3.5,
        prerequisites: ['p4-dp-1d'],
        summary: '2D coordinate state `dp[r][c]`, path counting (`Unique Paths`), min cost paths, DAG Grid DP with Memoization (`Longest Increasing Path in a Matrix`), and row-rolling O(C) compression.',
        learningObjectives: [
            'Identify directional DAG flow (`right / down`) for Bottom-Up Grid DP vs cyclic 4-way movement (`DFS + Memo` strictly on increasing order).',
            'Compress `O(R * C)` space down to `O(C)` single-row rolling updates.',
            'Know when 4-directional unweighted shortest distance requires BFS (`01 Matrix`) rather than naive grid DP.'
        ],
        completionCriteria: 'Solve `Unique Paths`, `Minimum Path Sum`, and `Longest Increasing Path in a Matrix`.',
        revisionCheckpoint: 'Why can `Longest Increasing Path` use DFS+Memo safely in 4 directions while `Minimum Path Sum` with arbitrary costs cannot?',
        lesson: {
            conceptExplanation: 'Grid DP computes properties cell-by-cell (`dp[r][c]`) using neighbors that must already be finalized (`[r-1][c]` and `[r][c-1]` for right/down movement). When strictly increasing values guarantee no cycles (`Longest Increasing Path`), 4-directional Memoization forms an acyclic DAG.',
            whyUseful: 'Models robot routing, cost matrices, multi-directional matrix DP, and space-optimized 2D tables.',
            intuition: 'To reach cell `(r, c)` moving only right or down, you could ONLY arrive from `(r-1, c)` above or `(r, c-1)` left — add or take min of those two answers!',
            stepByStep: [
                'Initialize top row and left column boundaries safely.',
                'Fill row by row: `dp[r][c] = cost[r][c] + min(dp[r-1][c], dp[r][c-1])`.',
                'For strictly increasing 4-way DFS (`Longest Increasing Path`), cache `memo[r][c]` without needing a visited cycle array.'
            ],
            pseudocode: `function uniquePaths(m, n):
    row = array(n, 1)
    for r from 1 to m - 1:
        for c from 1 to n - 1:
            row[c] = row[c] + row[c - 1]
    return row[n - 1]`,
            timeComplexity: 'O(R * C)',
            spaceComplexity: 'O(C) for rolling 1D DP; O(R * C) for 4-way memoization',
            commonMistakes: [
                'Running 2-pass top-left->bottom-right DP when all 4 directions are allowed (e.g. `01 Matrix` requires Multi-Source BFS or 2 opposite sweeps!).',
                'Forgetting obstacle/out-of-bounds base cases.'
            ],
            edgeCases: ['`1 x 1` grid', 'Grid with very narrow rows/cols (`1 x 100`)', 'Equal adjacent cell heights (`<=` must not cycle!)'],
            whenToUse: ['Grid traversal with restricted directions (`right/down`) or strictly monotonic DAG transitions.'],
            approachComparison: 'Directed Grid DP runs in O(R*C); unweighted 4-dir distances use Multi-Source BFS cleanly.'
        }
    }),

    defineTopic({
        slug: 'p4-dp-strings',
        phase: 4,
        sortOrder: 34,
        title: 'DP on Strings & Edit Transformation',
        level: 'advanced',
        estimatedHours: 5.0,
        prerequisites: ['p4-dp-grid'],
        summary: 'Two-string index states `dp[i][j]`: Longest Common Subsequence (LCS), Edit Distance (insert/delete/replace), Palindromic Substrings / Subsequences, and Wildcard / Subsequence Matching.',
        learningObjectives: [
            'Formulate `dp[i][j]` over prefixes `s1[0..i)` and `s2[0..j)` cleanly with empty-string row/col `0`.',
            'Map `match` (`1 + dp[i-1][j-1]`) vs `mismatch` (`insert / delete / replace`) cleanly.',
            'Recognize Longest Palindromic Subsequence as `LCS(s, reverse(s))`.'
        ],
        completionCriteria: 'Explore LCS DP Matrix in DSA Lab and solve `LCS`, `Edit Distance`, `Longest Palindromic Substring`, and `Distinct Subsequences`.',
        revisionCheckpoint: 'Distinguish what `dp[i-1][j]`, `dp[i][j-1]`, and `dp[i-1][j-1]` mean visually in `Edit Distance`!',
        dsaLabPath: '/dsa/dsa-lcs.html',
        dsaLabLabel: 'Visualize LCS DP Matrix in DSA Lab',
        visualType: 'dp-table',
        lesson: {
            conceptExplanation: 'String matching DP compares prefixes `s1[0..i)` and `s2[0..j)`. Whenever `s1[i-1] === s2[j-1]`, characters align and build from diagonal `dp[i-1][j-1]`; otherwise you transition from skipping left/top or substituting diagonally.',
            whyUseful: 'Diff tools, DNA alignment, spell checkers (`Edit Distance`), regex/wildcard globs, and palindrome maximization all rely on this 2D state pattern.',
            intuition: 'Pad DP table to `(N+1) x (M+1)` so row `0` and col `0` cleanly represent empty strings (`""`), removing boundary `if` clutter inside loops!',
            stepByStep: [
                'Allocate `(N+1) x (M+1)` table; initialize row `0` and col `0` (e.g. `dp[i][0] = i` for Edit Distance).',
                'Compare `s1[i-1] === s2[j-1]` -> take `dp[i-1][j-1]` (or `1 + ...` in LCS).',
                'On mismatch -> take `min/max` over `dp[i-1][j]` (delete), `dp[i][j-1]` (insert), and `dp[i-1][j-1]` (replace).'
            ],
            pseudocode: `function editDistance(a, b):
    m = len(a), n = len(b)
    dp = (m+1) x (n+1) grid
    init dp[i][0] = i, dp[0][j] = j
    for i from 1 to m:
        for j from 1 to n:
            if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1]
            else: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
    return dp[m][n]`,
            timeComplexity: 'O(M * N)',
            spaceComplexity: 'O(N) with 1D rolling row; O(M * N) full matrix',
            commonMistakes: [
                'Forgetting empty-string base row/column values (especially `"***"` matching empty string in `Wildcard Matching`!).',
                'Confusing contiguous Substring vs non-contiguous Subsequence.'
            ],
            edgeCases: ['Empty `""` string input', 'Identical strings', 'Wildcard `"*"` matching zero characters'],
            whenToUse: ['Comparing/aligning two strings, editing distance, palindrome partitioning/subsequences.'],
            approachComparison: '2D DP runs cleanly in O(M*N) for transformations; Expand-Around-Center checks `Longest Palindromic Substring` in O(N^2) time and O(1) space!'
        }
    }),

    defineTopic({
        slug: 'p4-dp-trees-partition',
        phase: 4,
        sortOrder: 35,
        title: 'DP on Trees & Partition Intervals (MCM)',
        level: 'advanced',
        estimatedHours: 4.5,
        prerequisites: ['p3-binary-trees', 'p4-dp-1d'],
        summary: 'Tuple-state Tree DP (`[withNode, withoutNode]` in `House Robber III`, `Binary Tree Cameras`) and Interval Partition DP (`dp[l][r]` iterating length `len = 2..N` in `MCM` / `Burst Balloons`).',
        learningObjectives: [
            'Return multi-state tuples from Postorder Tree DFS instead of mutating parent state awkwardly.',
            'Fill Interval DP tables in strictly increasing subsegment length order `[l..r]`.',
            'Understand the "LAST balloon burst" reversal trick in `Burst Balloons` to keep subproblems independent.'
        ],
        completionCriteria: 'Explore Matrix Chain Multiplication DP in DSA Lab and solve `House Robber III` and `Burst Balloons`.',
        revisionCheckpoint: 'Why must Interval DP (`MCM` / `Burst Balloons`) consider balloon `k` as the LAST operation rather than the first?',
        dsaLabPath: '/dsa/dsa-mcm.html',
        dsaLabLabel: 'Visualize Matrix Chain DP in DSA Lab',
        visualType: 'dp-table',
        lesson: {
            conceptExplanation: 'Tree DP evaluates optimal state combinations postorder from children up to root (returning e.g. `[robThis, skipThis]`). Interval/Partition DP evaluates contiguous slices `[l..r]` by trying every split pivot `k` cleanly after padding boundaries.',
            whyUseful: 'Covers advanced staff-level interview DP shapes (Trees & MCM Partitioning).',
            intuition: 'If you burst balloon `k` FIRST, left and right neighbors suddenly touch and become coupled! Instead, assume `k` is the LAST balloon popped inside `(l, r)` — then its neighbors are fixed constants `nums[l]` and `nums[r]`!',
            stepByStep: [
                'For Tree DP: return tuple `[pick, skip]` per subtree node.',
                'For Interval DP: pad array `[1, ...nums, 1]`, loop interval length `len` from `1` up to `N`.',
                'Try pivot `k` in `[l..r]` combining independent solved subproblems `(l..k-1)` and `(k+1..r)`.'
            ],
            pseudocode: `function robTree(node):
    if not node: return [0, 0]   // [withRoot, withoutRoot]
    L = robTree(node.left)
    R = robTree(node.right)
    withRoot = node.val + L[1] + R[1]
    withoutRoot = max(L[0], L[1]) + max(R[0], R[1])
    return [withRoot, withoutRoot]`,
            timeComplexity: 'O(N) Tree DP; O(N^3) Partition/Interval DP',
            spaceComplexity: 'O(H) Tree DP stack; O(N^2) Interval DP table',
            commonMistakes: [
                'Iterating `l` and `r` top-to-bottom naively so `dp[k+1][r]` isn’t computed yet — MUST iterate by increasing length or `l` descending!',
                'In `House Robber III`, forcing `withoutRoot = L[0] + R[0]` (wrong — skipping parent still lets children choose EITHER skip or rob!).'
            ],
            edgeCases: ['All zero balloons', 'Single node tree', 'Skewed chain requiring greedy vs optimal camera placement'],
            whenToUse: ['Tree independent-set / coverage problems, merging adjacent stones/balloons/matrices.'],
            approachComparison: 'Tuple-return Postorder runs Tree DP in clean O(N) single pass without needing a hash map keyed by TreeNode pointers.'
        }
    }),

    defineTopic({
        slug: 'p4-strings-range-queries',
        phase: 4,
        sortOrder: 36,
        title: 'Advanced String Matching & Range Queries (KMP / Fenwick / Segment Tree)',
        level: 'advanced',
        estimatedHours: 5.5,
        prerequisites: ['p2-prefix-sums', 'p3-binary-trees', 'p1-strings'],
        summary: 'KMP LPS failure-function linear string matching, Fenwick (Binary Indexed) Tree `idx & -idx` mutable prefix sums, and Segment Tree range queries/updates.',
        learningObjectives: [
            'Construct KMP’s LPS (Longest Prefix Suffix) array in O(M) and search text in O(N + M).',
            'Implement Fenwick Tree `update` & `query` using low-bit trick `idx & -idx` in 10 lines.',
            'Build and query a Segment Tree for mutable Range Sum / Range Min in O(log N).'
        ],
        completionCriteria: 'Solve `Find Index of First Occurrence`, `Longest Happy Prefix`, `Range Sum Query - Mutable`, and CSES Range Queries.',
        revisionCheckpoint: 'Compare Fenwick Tree (BIT) vs Segment Tree: when is BIT better, and when MUST you use a Segment Tree?',
        lesson: {
            conceptExplanation: 'Naive substring matching resets backward to O(N*M); KMP’s LPS array remembers longest matched prefix so text pointer never moves backward (`O(N+M)`). Meanwhile, when an array changes dynamically between range queries, Prefix Sums fail (`O(N)` rebuild) — Fenwick & Segment Trees support BOTH point updates and range queries in `O(log N)`.',
            whyUseful: 'Bridges interview preparation into top-tier algorithmic & competitive programming mastery.',
            intuition: 'Fenwick Tree stores partial sums across power-of-2 responsibility blocks defined by the lowest set bit `i & (-i)`. Segment Tree builds a binary tree halving `[L..R]` until leaves.',
            stepByStep: [
                'KMP: build `lps[0..m-1]` keeping `len` fallback `len = lps[len - 1]` on mismatch.',
                'Fenwick (1-indexed): update `for (; i <= n; i += i & -i) bit[i] += delta`; query `sum += bit[i]; i -= i & -i`.',
                'Segment Tree: build `[0..n-1]`, merge left/right children; query partial overlaps in O(log N).'
            ],
            pseudocode: `// Fenwick (Binary Indexed) Tree (1-based)
add(i, delta):
    while i <= n:
        bit[i] += delta
        i += (i & -i)
prefixSum(i):
    s = 0
    while i > 0:
        s += bit[i]
        i -= (i & -i)
    return s`,
            timeComplexity: 'O(N + M) KMP; O(log N) Fenwick / Segment Tree update & query',
            spaceComplexity: 'O(M) LPS array; O(N) BIT or O(4*N) Segment Tree',
            commonMistakes: [
                '0-indexing a Fenwick Tree (`0 += 0 & -0` loops infinitely!) -> ALWAYS 1-index `bit[1..n]`.',
                'Resetting `len = 0` on mismatch in KMP instead of falling back to `lps[len - 1]`.'
            ],
            edgeCases: ['Empty pattern or `pattern.length > text.length`', 'Negative delta updates in `Range Sum Query - Mutable`', 'Coordinate compression for negative values (`Count of Smaller Numbers After Self`)'],
            whenToUse: ['Exact linear pattern/border detection (KMP), mutable range sums/min/inversions (Fenwick/Segment Tree).'],
            approachComparison: 'Fenwick Tree is ~2x faster & simpler for invertible ops (`+`, `^`); Segment Tree supports non-invertible Range `Min/Max/GCD` and lazy range updates.'
        }
    })
];

module.exports = {
    PHASES,
    TOPICS
};
