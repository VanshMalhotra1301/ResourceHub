/**
 * Skills Seekers DSA Academy - Unified Curated Curriculum & Multi-Track Catalogue
 * Combines Phases 0-4, 36 Concept Lessons, and 190 Verified Non-Duplicate Problems
 * across 5 independent tracks sharing one canonical catalogue.
 */

const { PHASES, TOPICS } = require('./dsaTopics');
const { PROBLEMS_PART_1 } = require('./dsaProblemsPart1');
const { PROBLEMS_PART_2 } = require('./dsaProblemsPart2');

const PROBLEMS = [...PROBLEMS_PART_1, ...PROBLEMS_PART_2].map((item, idx) => ({
    ...item,
    sortOrder: idx + 1
}));

const problemsBySlug = new Map(PROBLEMS.map(item => [item.slug, item]));
const topicsBySlug = new Map(TOPICS.map(t => [t.slug, t]));

// Keep only valid catalog related slugs
PROBLEMS.forEach(item => {
    item.relatedSlugs = (item.relatedSlugs || []).filter(rs => rs !== item.slug && problemsBySlug.has(rs));
});

// ── Track Slug Lists (Shared Catalogue, Zero Problem Duplication) ───────────
const ESSENTIALS_45_SLUGS = [
    // Arrays & Hashing (5)
    'two-sum', 'contains-duplicate', 'valid-anagram', 'group-anagrams', 'product-of-array-except-self',
    // Two Pointers & Sliding Window (6)
    'valid-palindrome', 'two-sum-ii-input-array-is-sorted', '3sum', 'container-with-most-water',
    'best-time-to-buy-and-sell-stock', 'longest-substring-without-repeating-characters',
    // Binary Search & Stack (5)
    'binary-search', 'search-in-rotated-sorted-array', 'koko-eating-bananas', 'valid-parentheses', 'daily-temperatures',
    // Linked List & Fast/Slow (5)
    'reverse-linked-list', 'merge-two-sorted-lists', 'linked-list-cycle', 'remove-nth-node-from-end-of-list', 'lru-cache',
    // Trees & BST (7)
    'invert-binary-tree', 'maximum-depth-of-binary-tree', 'diameter-of-binary-tree',
    'binary-tree-level-order-traversal', 'lowest-common-ancestor-of-a-binary-tree',
    'validate-binary-search-tree', 'kth-smallest-element-in-a-bst',
    // Heap, Trie & Backtracking (5)
    'kth-largest-element-in-an-array', 'implement-trie-prefix-tree', 'subsets', 'combination-sum', 'permutations',
    // Graphs, Intervals & Greedy (6)
    'number-of-islands', 'rotting-oranges', 'course-schedule', 'merge-intervals', 'maximum-subarray', 'jump-game',
    // DP & Bits (6)
    'climbing-stairs', 'house-robber', 'coin-change', 'longest-increasing-subsequence', 'unique-paths', 'longest-common-subsequence'
];

const REVISION_75_SLUGS = [
    // Arrays & Hashing (7)
    'contains-duplicate', 'valid-anagram', 'two-sum', 'group-anagrams',
    'top-k-frequent-elements', 'product-of-array-except-self', 'longest-consecutive-sequence',
    // Two Pointers & Sliding Window (9)
    'valid-palindrome', 'two-sum-ii-input-array-is-sorted', '3sum', 'container-with-most-water', 'trapping-rain-water',
    'best-time-to-buy-and-sell-stock', 'longest-substring-without-repeating-characters',
    'longest-repeating-character-replacement', 'minimum-window-substring',
    // Binary Search & Stack/Queue (6)
    'binary-search', 'find-minimum-in-rotated-sorted-array', 'search-in-rotated-sorted-array',
    'valid-parentheses', 'daily-temperatures', 'largest-rectangle-in-histogram',
    // Linked Lists (6)
    'reverse-linked-list', 'merge-two-sorted-lists', 'linked-list-cycle',
    'reorder-list', 'remove-nth-node-from-end-of-list', 'merge-k-sorted-lists',
    // Trees & BST (12)
    'invert-binary-tree', 'maximum-depth-of-binary-tree', 'same-tree', 'subtree-of-another-tree',
    'diameter-of-binary-tree', 'lowest-common-ancestor-of-a-binary-search-tree',
    'binary-tree-level-order-traversal', 'validate-binary-search-tree',
    'kth-smallest-element-in-a-bst', 'construct-binary-tree-from-preorder-and-inorder-traversal',
    'binary-tree-maximum-path-sum', 'serialize-and-deserialize-binary-tree',
    // Tries & Heaps (5)
    'implement-trie-prefix-tree', 'design-add-and-search-words-data-structure', 'word-search-ii',
    'kth-largest-element-in-an-array', 'find-median-from-data-stream',
    // Backtracking (3)
    'subsets', 'combination-sum', 'word-search',
    // Graphs, Topo, DSU, Shortest Path (8)
    'number-of-islands', 'clone-graph', 'pacific-atlantic-water-flow', 'course-schedule',
    'graph-is-tree-gfg', 'number-of-provinces', 'alien-dictionary-gfg', 'network-delay-time',
    // Dynamic Programming (11)
    'climbing-stairs', 'house-robber', 'house-robber-ii', 'longest-palindromic-substring',
    'palindromic-substrings', 'decode-ways', 'coin-change', 'maximum-product-subarray',
    'word-break', 'longest-increasing-subsequence', 'unique-paths',
    // Greedy, Intervals & Bits (8)
    'longest-common-subsequence', 'maximum-subarray', 'jump-game', 'insert-interval',
    'merge-intervals', 'non-overlapping-intervals', 'number-of-1-bits', 'counting-bits'
];

// Build 150-Problem Track: curated interview focus excluding Phase 0 elementary warmups until reaching 150
const INTERVIEW_150_SET = new Set(REVISION_75_SLUGS);
for (const prob of PROBLEMS) {
    if (INTERVIEW_150_SET.size >= 150) break;
    if (prob.primaryTopicSlug === 'p0-basics-debugging') continue;
    if (!INTERVIEW_150_SET.has(prob.slug)) {
        INTERVIEW_150_SET.add(prob.slug);
    }
}
// Order interview-150 cleanly following Phase 0 -> Phase 4 curriculum progression
const INTERVIEW_150_SLUGS = PROBLEMS.filter(item => INTERVIEW_150_SET.has(item.slug)).map(item => item.slug);
const COMPLETE_ROADMAP_SLUGS = PROBLEMS.map(item => item.slug);

const TRACKS = [
    {
        slug: 'complete-roadmap',
        title: 'Complete DSA Roadmap',
        shortTitle: 'Complete Roadmap',
        subtitle: 'Full beginner-to-advanced curriculum across Phases 0–4: Foundations, Data Structures, Patterns, Graphs, and Dynamic Programming.',
        targetAudience: 'Absolute Beginners -> Complete Mastery',
        sortOrder: 1,
        badge: 'Recommended All-in-One',
        sourceNote: 'Skills Seekers original Phase 0–4 unified curriculum synthesizing foundational logic with interview-ready patterns.',
        problemSlugs: COMPLETE_ROADMAP_SLUGS
    },
    {
        slug: 'interview-essentials',
        title: 'Interview Essentials',
        shortTitle: 'Interview Essentials',
        subtitle: 'A high-yield 45-problem starter track focusing on the most frequently tested coding interview building blocks.',
        targetAudience: 'Fast Interview Ramp-Up',
        sortOrder: 2,
        badge: '45 Core Problems',
        sourceNote: 'Skills Seekers curated high-ROI problem selection across major interview pattern buckets.',
        problemSlugs: ESSENTIALS_45_SLUGS
    },
    {
        slug: 'revision-75',
        title: '75-Problem Revision Track',
        shortTitle: '75 Revision',
        subtitle: 'Compact pattern-based 75-problem revision path inspired by popular 75-question interview revision sheets using free public platform links.',
        targetAudience: 'Last-Mile Interview Revision',
        sortOrder: 3,
        badge: '75 Pattern Staples',
        sourceNote: 'Skills Seekers original curated pattern revision track inspired by public 75-problem interview formats (not an official third-party sheet copy).',
        problemSlugs: REVISION_75_SLUGS
    },
    {
        slug: 'interview-150',
        title: '150-Problem Interview Track',
        shortTitle: '150 Interview',
        subtitle: 'Comprehensive 150-problem progressive interview preparation path spanning core data structures, pattern depth, graphs, and DP.',
        targetAudience: 'Product & Tier-1 Interviews',
        sortOrder: 4,
        badge: '150 Interview Focus',
        sourceNote: 'Skills Seekers structured 150-problem interview roadmap built over verified public problems.',
        problemSlugs: INTERVIEW_150_SLUGS
    },
    {
        slug: 'topic-wise',
        title: 'Topic-Wise Practice',
        shortTitle: 'Topic-Wise Practice',
        subtitle: 'Practice independently across any Phase or Topic (Arrays, Trees, Graphs, DP, Tries, Range Queries) ordered Easy -> Medium -> Hard.',
        targetAudience: 'Targeted Skill Strengthening',
        sortOrder: 5,
        badge: '36 Topics',
        sourceNote: 'Skills Seekers shared catalogue organized for focused topic and weakness drilling.',
        problemSlugs: COMPLETE_ROADMAP_SLUGS
    }
];

const tracksBySlug = new Map(TRACKS.map(t => [t.slug, t]));

// Pre-compute track memberships on each problem cleanly for fast API filtering
const tracksPerProblem = new Map();
PROBLEMS.forEach(item => tracksPerProblem.set(item.slug, []));
TRACKS.forEach(track => {
    track.problemSlugs.forEach((pSlug, idx) => {
        const list = tracksPerProblem.get(pSlug);
        if (list) list.push({ trackSlug: track.slug, position: idx + 1 });
    });
});
PROBLEMS.forEach(item => {
    item.tracks = (tracksPerProblem.get(item.slug) || []).map(x => x.trackSlug);
    item.trackPositions = tracksPerProblem.get(item.slug) || [];
});

/**
 * Validate entire curriculum catalogue invariants (uniqueness, verified URLs, DAG acyclicity, track counts).
 */
function validateCatalog() {
    const errors = [];
    if (TOPICS.length !== 36) errors.push(`Expected 36 topics, got ${TOPICS.length}`);

    // Verify DAG has no cycles & all prerequisites exist
    const visiting = new Set();
    const visited = new Set();
    function hasCycle(slug) {
        if (visiting.has(slug)) return true;
        if (visited.has(slug)) return false;
        visiting.add(slug);
        const t = topicsBySlug.get(slug);
        if (!t) return false;
        for (const req of t.prerequisites || []) {
            if (!topicsBySlug.has(req)) errors.push(`Missing prerequisite ${req} on ${slug}`);
            if (hasCycle(req)) return true;
        }
        visiting.delete(slug);
        visited.add(slug);
        return false;
    }
    for (const t of TOPICS) {
        if (hasCycle(t.slug)) errors.push(`Cycle detected at topic ${t.slug}`);
    }

    // Verify Problems uniqueness & URLs
    const seenUrls = new Set();
    for (const prob of PROBLEMS) {
        if (!prob.linkVerified || !/^https?:\/\//.test(prob.externalUrl || '')) {
            errors.push(`Unverified external URL on ${prob.slug}`);
        }
        if (seenUrls.has(prob.externalUrl)) errors.push(`Duplicate external URL ${prob.externalUrl}`);
        seenUrls.add(prob.externalUrl);
        if (!topicsBySlug.has(prob.primaryTopicSlug)) {
            errors.push(`Unknown primaryTopicSlug ${prob.primaryTopicSlug} on ${prob.slug}`);
        }
    }

    // Verify exact Track counts & clean memberships
    for (const tr of TRACKS) {
        const uniq = new Set(tr.problemSlugs);
        if (uniq.size !== tr.problemSlugs.length) {
            errors.push(`Track ${tr.slug} has duplicate problem slugs!`);
        }
        for (const pSlug of tr.problemSlugs) {
            if (!problemsBySlug.has(pSlug)) errors.push(`Track ${tr.slug} references missing problem ${pSlug}`);
        }
    }
    if (ESSENTIALS_45_SLUGS.length !== 45) errors.push(`Expected 45 essentials, got ${ESSENTIALS_45_SLUGS.length}`);
    if (REVISION_75_SLUGS.length !== 75) errors.push(`Expected 75 revision, got ${REVISION_75_SLUGS.length}`);
    if (INTERVIEW_150_SLUGS.length !== 150) errors.push(`Expected 150 interview, got ${INTERVIEW_150_SLUGS.length}`);

    if (errors.length > 0) {
        throw new Error(`DSA Catalog integrity check failed:\n- ${errors.join('\n- ')}`);
    }
    return {
        topicsCount: TOPICS.length,
        problemsCount: PROBLEMS.length,
        tracksCount: TRACKS.length,
        essentialsCount: ESSENTIALS_45_SLUGS.length,
        revisionCount: REVISION_75_SLUGS.length,
        interview150Count: INTERVIEW_150_SLUGS.length
    };
}

validateCatalog();

module.exports = {
    PHASES,
    TOPICS,
    PROBLEMS,
    TRACKS,
    topicsBySlug,
    problemsBySlug,
    tracksBySlug,
    validateCatalog
};
