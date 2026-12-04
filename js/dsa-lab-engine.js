/**
 * Skills Seekers - Reusable Interactive DSA Lab Step Simulation Engine
 * Powers both Visual DSA Lab extensions (/pages/dsa/*) and DSA Academy inline lesson visualizers.
 */
(function (global) {
    'use strict';

    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    const SPEED_MAP_MS = {
        1: 1400,
        2: 950,
        3: 650,
        4: 380,
        5: 190
    };
    const SPEED_LABELS = {
        1: '0.5x',
        2: '0.75x',
        3: '1.0x',
        4: '1.5x',
        5: '2.5x'
    };

    // ── Frame Generators for All 6 Simulation Families ────────────────────────
    function buildSlidingWindowFrames(arr = [2, 1, 5, 1, 3, 2], k = 3) {
        const nums = Array.isArray(arr) && arr.length ? arr.slice(0, 12) : [2, 1, 5, 1, 3, 2];
        const winK = Math.max(1, Math.min(k || 3, nums.length));
        const frames = [];
        let sum = 0;
        let best = -Infinity;
        let bestRange = [-1, -1];
        const code = [
            'function maxWindowSum(nums, k):',
            '  winSum = 0, best = -INF',
            '  for right from 0 to len(nums) - 1:',
            '    winSum += nums[right]',
            '    if right >= k - 1:',
            '      best = max(best, winSum)',
            '      winSum -= nums[right - k + 1]',
            '  return best'
        ];

        frames.push({
            type: 'array-window',
            nums, left: 0, right: -1, activeIdx: -1, bestRange: [-1, -1],
            metrics: { winSum: 0, best: '-', k: winK },
            pseudoLine: 1,
            explanation: `Initialize fixed window of size k = ${winK} with winSum = 0.`,
            code
        });

        for (let right = 0; right < nums.length; right++) {
            const left = Math.max(0, right - winK + 1);
            sum += nums[right];
            frames.push({
                type: 'array-window',
                nums, left, right, activeIdx: right, bestRange: [...bestRange],
                metrics: { winSum: sum, best: best === -Infinity ? '-' : best, k: winK },
                pseudoLine: 3,
                explanation: `Expand right -> index ${right} (${nums[right]}): winSum becomes ${sum}.`,
                code
            });

            if (right >= winK - 1) {
                if (sum > best) {
                    best = sum;
                    bestRange = [left, right];
                }
                frames.push({
                    type: 'array-window',
                    nums, left, right, activeIdx: right, bestRange: [...bestRange],
                    metrics: { winSum: sum, best, k: winK },
                    pseudoLine: 5,
                    explanation: `Full window [${left}..${right}] has sum ${sum}. Best updated to ${best}.`,
                    code
                });
                const outgoing = nums[left];
                sum -= outgoing;
                if (right < nums.length - 1) {
                    frames.push({
                        type: 'array-window',
                        nums, left: left + 1, right, activeIdx: left, bestRange: [...bestRange],
                        metrics: { winSum: sum, best, k: winK },
                        pseudoLine: 6,
                        explanation: `Slide left past index ${left} (${outgoing}): subtract outgoing element -> winSum = ${sum}.`,
                        code
                    });
                }
            }
        }
        return frames;
    }

    function buildLinkedListReversalFrames(values = [10, 20, 30, 40]) {
        const vals = Array.isArray(values) && values.length ? values.slice(0, 7) : [10, 20, 30, 40];
        const code = [
            'prev = null, curr = head',
            'while curr != null:',
            '  nxt = curr.next     // save remaining chain',
            '  curr.next = prev    // reverse link',
            '  prev = curr',
            '  curr = nxt',
            'return prev'
        ];
        const links = vals.map((_, i) => (i < vals.length - 1 ? i + 1 : null));
        const frames = [];

        frames.push({
            type: 'linked-list',
            vals, links: [...links], prev: -1, curr: 0, nxt: null,
            pseudoLine: 0,
            explanation: 'Start: prev = null, curr = node(0). Every node points forward.',
            code
        });

        let prev = -1;
        let curr = 0;
        while (curr !== null && curr < vals.length) {
            const nxt = links[curr];
            frames.push({
                type: 'linked-list',
                vals, links: [...links], prev, curr, nxt,
                pseudoLine: 2,
                explanation: `Save nxt = ${nxt !== null ? vals[nxt] : 'null'} before overwriting curr.next!`,
                code
            });
            links[curr] = prev === -1 ? null : prev;
            frames.push({
                type: 'linked-list',
                vals, links: [...links], prev, curr, nxt,
                pseudoLine: 3,
                explanation: `Reverse pointer: ${vals[curr]}.next now points backward to ${prev !== -1 ? vals[prev] : 'null'}.`,
                code
            });
            prev = curr;
            curr = nxt;
            frames.push({
                type: 'linked-list',
                vals, links: [...links], prev, curr, nxt: null,
                pseudoLine: 5,
                explanation: `Advance pointers: prev -> ${vals[prev]}, curr -> ${curr !== null ? vals[curr] : 'null'}.`,
                code
            });
        }
        frames.push({
            type: 'linked-list',
            vals, links: [...links], prev, curr: null, nxt: null,
            pseudoLine: 6,
            explanation: `Done! curr is null; return prev (${vals[prev]}) as the new head.`,
            code
        });
        return frames;
    }

    function buildMonotonicStackFrames(nums = [73, 74, 75, 71, 69, 72, 76, 73]) {
        const arr = Array.isArray(nums) && nums.length ? nums.slice(0, 10) : [73, 74, 75, 71, 69, 72, 76, 73];
        const ans = Array(arr.length).fill(0);
        const st = [];
        const code = [
            'st = []  // indices in decreasing value order',
            'for i from 0 to len(temps) - 1:',
            '  while st not empty and temps[i] > temps[st.top]:',
            '    prevIdx = st.pop()',
            '    ans[prevIdx] = i - prevIdx',
            '  st.push(i)'
        ];
        const frames = [{
            type: 'stack-queue',
            nums: arr, stack: [], ans: [...ans], activeIdx: -1, poppedIdx: -1,
            pseudoLine: 0,
            explanation: 'Initialize empty Monotonic Decreasing Stack storing waiting day indices.',
            code
        }];

        for (let i = 0; i < arr.length; i++) {
            frames.push({
                type: 'stack-queue',
                nums: arr, stack: st.map(idx => ({ idx, val: arr[idx] })), ans: [...ans], activeIdx: i, poppedIdx: -1,
                pseudoLine: 1,
                explanation: `Inspect day ${i}: temperature = ${arr[i]}. Compare against stack top.`,
                code
            });
            while (st.length > 0 && arr[i] > arr[st[st.length - 1]]) {
                const prev = st.pop();
                ans[prev] = i - prev;
                frames.push({
                    type: 'stack-queue',
                    nums: arr, stack: st.map(idx => ({ idx, val: arr[idx] })), ans: [...ans], activeIdx: i, poppedIdx: prev,
                    pseudoLine: 4,
                    explanation: `${arr[i]} > ${arr[prev]} (day ${prev}): pop day ${prev} and record wait = ${i} - ${prev} = ${ans[prev]} day(s)!`,
                    code
                });
            }
            st.push(i);
            frames.push({
                type: 'stack-queue',
                nums: arr, stack: st.map(idx => ({ idx, val: arr[idx] })), ans: [...ans], activeIdx: i, poppedIdx: -1,
                pseudoLine: 5,
                explanation: `Push day ${i} (${arr[i]}) onto monotonic stack.`,
                code
            });
        }
        return frames;
    }

    function buildTreeTraversalFrames(mode = 'inorder') {
        // Complete balanced BST layout: nodes [0..6]
        const nodes = [
            { id: 0, val: 4, left: 1, right: 2, x: 240, y: 38 },
            { id: 1, val: 2, left: 3, right: 4, x: 130, y: 112 },
            { id: 2, val: 6, left: 5, right: 6, x: 350, y: 112 },
            { id: 3, val: 1, left: null, right: null, x: 75, y: 188 },
            { id: 4, val: 3, left: null, right: null, x: 185, y: 188 },
            { id: 5, val: 5, left: null, right: null, x: 295, y: 188 },
            { id: 6, val: 7, left: null, right: null, x: 405, y: 188 }
        ];
        const codeMap = {
            inorder: [
                'function inorder(node):',
                '  if !node: return',
                '  inorder(node.left)',
                '  visit(node.val)   // yields sorted BST!',
                '  inorder(node.right)'
            ],
            preorder: [
                'function preorder(node):',
                '  if !node: return',
                '  visit(node.val)',
                '  preorder(node.left)',
                '  preorder(node.right)'
            ],
            postorder: [
                'function postorder(node):',
                '  if !node: return',
                '  postorder(node.left)',
                '  postorder(node.right)',
                '  visit(node.val)'
            ],
            bfs: [
                'q = Queue([root])',
                'while q not empty:',
                '  node = q.pop()',
                '  visit(node.val)',
                '  push non-null left & right children'
            ]
        };
        const code = codeMap[mode] || codeMap.inorder;
        const visited = [];
        const frames = [{
            type: 'tree',
            nodes, currentId: null, visited: [], queueOrStack: [],
            pseudoLine: 0,
            explanation: `Start ${mode.toUpperCase()} traversal from root (4).`,
            code
        }];

        if (mode === 'bfs') {
            const q = [0];
            while (q.length) {
                const id = q.shift();
                const n = nodes[id];
                visited.push(n.val);
                if (n.left !== null) q.push(n.left);
                if (n.right !== null) q.push(n.right);
                frames.push({
                    type: 'tree',
                    nodes, currentId: id, visited: [...visited], queueOrStack: q.map(k => nodes[k].val),
                    pseudoLine: 3,
                    explanation: `Dequeue ${n.val}, visit it, and enqueue available children -> Queue: [${q.map(k => nodes[k].val).join(', ')}].`,
                    code
                });
            }
        } else {
            function dfs(id) {
                if (id === null) return;
                const n = nodes[id];
                frames.push({
                    type: 'tree',
                    nodes, currentId: id, visited: [...visited], queueOrStack: [],
                    pseudoLine: 0,
                    explanation: `Enter node ${n.val}.`,
                    code
                });
                if (mode === 'preorder') {
                    visited.push(n.val);
                    frames.push({
                        type: 'tree',
                        nodes, currentId: id, visited: [...visited], queueOrStack: [],
                        pseudoLine: 2,
                        explanation: `Preorder visit ${n.val} BEFORE descending children.`,
                        code
                    });
                }
                if (n.left !== null) dfs(n.left);
                if (mode === 'inorder') {
                    visited.push(n.val);
                    frames.push({
                        type: 'tree',
                        nodes, currentId: id, visited: [...visited], queueOrStack: [],
                        pseudoLine: 3,
                        explanation: `Inorder visit ${n.val} after finishing left subtree -> sorted sequence [${visited.join(', ')}].`,
                        code
                    });
                }
                if (n.right !== null) dfs(n.right);
                if (mode === 'postorder') {
                    visited.push(n.val);
                    frames.push({
                        type: 'tree',
                        nodes, currentId: id, visited: [...visited], queueOrStack: [],
                        pseudoLine: 4,
                        explanation: `Postorder visit ${n.val} AFTER both left and right subtrees complete.`,
                        code
                    });
                }
            }
            dfs(0);
        }
        return frames;
    }

    function buildMinHeapFrames(inserts = [24, 15, 30, 8, 19, 5]) {
        const vals = Array.isArray(inserts) && inserts.length ? inserts.slice(0, 7) : [24, 15, 30, 8, 19, 5];
        const heap = [];
        const code = [
            'function heapPush(x):',
            '  heap.append(x)',
            '  i = len(heap) - 1',
            '  while i > 0 and heap[parent(i)] > heap[i]:',
            '    swap(heap[parent(i)], heap[i])',
            '    i = parent(i)'
        ];
        const frames = [{
            type: 'heap',
            heap: [], activePair: [],
            pseudoLine: 0,
            explanation: 'Empty Binary Min-Heap. Parent of index i is Math.floor((i - 1) / 2).',
            code
        }];

        for (const x of vals) {
            heap.push(x);
            let i = heap.length - 1;
            frames.push({
                type: 'heap',
                heap: [...heap], activePair: [i],
                pseudoLine: 1,
                explanation: `Append ${x} at next complete-tree slot index ${i}.`,
                code
            });
            while (i > 0) {
                const par = Math.floor((i - 1) / 2);
                if (heap[par] <= heap[i]) {
                    frames.push({
                        type: 'heap',
                        heap: [...heap], activePair: [par, i],
                        pseudoLine: 3,
                        explanation: `Heap property satisfied: parent heap[${par}] (${heap[par]}) <= child heap[${i}] (${heap[i]}). Stop bubble-up.`,
                        code
                    });
                    break;
                }
                const tmp = heap[par];
                heap[par] = heap[i];
                heap[i] = tmp;
                frames.push({
                    type: 'heap',
                    heap: [...heap], activePair: [par, i],
                    pseudoLine: 4,
                    explanation: `Swap child ${heap[par]} with larger parent ${heap[i]} (bubble-up to index ${par}).`,
                    code
                });
                i = par;
            }
        }
        return frames;
    }

    function buildBacktrackingSubsetsFrames(arr = [1, 2, 3]) {
        const nums = Array.isArray(arr) && arr.length ? arr.slice(0, 4) : [1, 2, 3];
        const code = [
            'function backtrack(start, path):',
            '  results.push(copy(path))',
            '  for i from start to len(nums) - 1:',
            '    path.push(nums[i])          // CHOOSE',
            '    backtrack(i + 1, path)      // EXPLORE',
            '    path.pop()                  // UNCHOOSE'
        ];
        const frames = [];
        const results = [];
        const path = [];
        const callStack = [];

        function dfs(start) {
            callStack.push(`dfs(${start}, [${path.join(',')}])`);
            results.push([...path]);
            frames.push({
                type: 'recursion',
                nums, start, path: [...path], results: results.map(r => `[${r.join(',')}]`),
                callStack: [...callStack],
                pseudoLine: 1,
                explanation: `Record copy [${path.join(', ')}] at entry of dfs(start=${start}).`,
                code
            });

            for (let i = start; i < nums.length; i++) {
                path.push(nums[i]);
                frames.push({
                    type: 'recursion',
                    nums, start, activeChoice: nums[i], path: [...path], results: results.map(r => `[${r.join(',')}]`),
                    callStack: [...callStack],
                    pseudoLine: 3,
                    explanation: `CHOOSE ${nums[i]} -> current path [${path.join(', ')}].`,
                    code
                });
                dfs(i + 1);
                const removed = path.pop();
                frames.push({
                    type: 'recursion',
                    nums, start, activeChoice: removed, path: [...path], results: results.map(r => `[${r.join(',')}]`),
                    callStack: [...callStack],
                    pseudoLine: 5,
                    explanation: `UNCHOOSE (pop ${removed}) -> backtrack cleanly to [${path.join(', ')}].`,
                    code
                });
            }
            callStack.pop();
        }
        dfs(0);
        return frames;
    }

    // ── SVG & HTML Frame Renderers ────────────────────────────────────────────
    function renderStageHtml(frame) {
        if (!frame) return '<div class="text-slate-500 text-sm py-8 text-center">No simulation frames generated.</div>';

        if (frame.type === 'array-window') {
            const cells = frame.nums.map((val, idx) => {
                const inWin = frame.right >= 0 && idx >= frame.left && idx <= frame.right;
                const isBest = frame.bestRange[0] >= 0 && idx >= frame.bestRange[0] && idx <= frame.bestRange[1];
                const border = inWin ? 'border-cyan-400 bg-cyan-500/20 text-white shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                    : isBest ? 'border-emerald-400/50 bg-emerald-500/10 text-emerald-200'
                    : 'border-white/10 bg-white/5 text-slate-300';
                const ptrs = [];
                if (frame.right >= 0 && idx === frame.left) ptrs.push('<span class="text-amber-300">L</span>');
                if (frame.right >= 0 && idx === frame.right) ptrs.push('<span class="text-cyan-300">R</span>');
                return `
                    <div class="flex flex-col items-center gap-1">
                        <div class="w-11 h-11 rounded-xl border ${border} flex items-center justify-center font-mono font-bold text-sm transition-all">${val}</div>
                        <span class="text-[10px] font-mono text-slate-500">[${idx}]</span>
                        <span class="text-[10px] font-mono font-bold h-4">${ptrs.join(' ')}</span>
                    </div>`;
            }).join('');
            return `
                <div class="flex flex-wrap justify-center gap-2.5 py-4">${cells}</div>
                <div class="flex flex-wrap justify-center gap-3 mt-2 text-xs font-mono">
                    <span class="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">Window Sum: ${frame.metrics.winSum}</span>
                    <span class="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">Best Sum: ${frame.metrics.best}</span>
                    <span class="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">k = ${frame.metrics.k}</span>
                </div>`;
        }

        if (frame.type === 'linked-list') {
            const nodesHtml = frame.vals.map((v, i) => {
                const labels = [];
                if (frame.prev === i) labels.push('<span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">prev</span>');
                if (frame.curr === i) labels.push('<span class="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">curr</span>');
                if (frame.nxt === i) labels.push('<span class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">nxt</span>');
                const pointsLeft = frame.links[i] === (i - 1) || (frame.links[i] === null && i === 0 && frame.prev >= 0);
                const linkLabel = frame.links[i] === null ? 'null' : frame.vals[frame.links[i]];
                const ring = frame.curr === i ? 'border-cyan-400 bg-cyan-500/15' : frame.prev === i ? 'border-emerald-400/70 bg-emerald-500/10' : 'border-white/15 bg-white/5';
                return `
                    <div class="flex flex-col items-center gap-1.5">
                        <div class="flex gap-1 min-h-[20px] text-[10px] font-mono">${labels.join('')}</div>
                        <div class="px-4 py-2.5 rounded-xl border ${ring} text-center transition-all min-w-[74px]">
                            <div class="text-sm font-mono font-bold text-white">${v}</div>
                            <div class="text-[10px] font-mono ${pointsLeft ? 'text-emerald-300' : 'text-slate-400'}">next→${linkLabel}</div>
                        </div>
                    </div>`;
            }).join('<div class="text-slate-600 font-mono text-sm self-center mt-5">|</div>');
            return `<div class="flex flex-wrap justify-center items-center gap-2 py-5">${nodesHtml}</div>`;
        }

        if (frame.type === 'stack-queue') {
            const bars = frame.nums.map((v, idx) => {
                const isActive = idx === frame.activeIdx;
                const isPopped = idx === frame.poppedIdx;
                const cls = isActive ? 'border-cyan-400 bg-cyan-500/20 text-white'
                    : isPopped ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                    : 'border-white/10 bg-white/5 text-slate-300';
                return `
                    <div class="flex flex-col items-center gap-1">
                        <div class="px-2.5 py-1.5 rounded-lg border ${cls} font-mono text-xs font-bold">${v}</div>
                        <span class="text-[10px] font-mono text-emerald-300">ans:${frame.ans[idx]}</span>
                    </div>`;
            }).join('');
            const stackItems = frame.stack.length
                ? frame.stack.map(s => `<span class="px-2.5 py-1 rounded-lg bg-purple-500/15 border border-purple-500/30 text-purple-200 font-mono text-xs">day ${s.idx}: ${s.val}</span>`).join(' ')
                : '<span class="text-xs text-slate-500 font-mono">[empty stack]</span>';
            return `
                <div class="space-y-4 py-2">
                    <div class="flex flex-wrap justify-center gap-2">${bars}</div>
                    <div class="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-white/10">
                        <span class="text-[11px] uppercase tracking-wider font-bold text-slate-400">Monotonic Stack (bottom → top):</span>
                        ${stackItems}
                    </div>
                </div>`;
        }

        if (frame.type === 'tree') {
            const edges = [];
            frame.nodes.forEach(n => {
                if (n.left !== null) {
                    const c = frame.nodes[n.left];
                    edges.push(`<line x1="${n.x}" y1="${n.y}" x2="${c.x}" y2="${c.y}" stroke="rgba(148,163,184,0.35)" stroke-width="2" />`);
                }
                if (n.right !== null) {
                    const c = frame.nodes[n.right];
                    edges.push(`<line x1="${n.x}" y1="${n.y}" x2="${c.x}" y2="${c.y}" stroke="rgba(148,163,184,0.35)" stroke-width="2" />`);
                }
            });
            const circles = frame.nodes.map(n => {
                const isCurr = frame.currentId === n.id;
                const isVis = frame.visited.includes(n.val);
                const fill = isCurr ? 'rgba(34,211,238,0.35)' : isVis ? 'rgba(52,211,153,0.28)' : 'rgba(15,23,42,0.9)';
                const stroke = isCurr ? '#22d3ee' : isVis ? '#34d399' : '#475569';
                return `
                    <g>
                        <circle cx="${n.x}" cy="${n.y}" r="20" fill="${fill}" stroke="${stroke}" stroke-width="2.5"></circle>
                        <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-weight="700" font-size="13">${n.val}</text>
                    </g>`;
            });
            return `
                <div class="flex flex-col items-center gap-3 py-2">
                    <svg viewBox="0 0 480 225" class="w-full max-w-md h-auto">${edges.join('')}${circles.join('')}</svg>
                    <div class="text-xs font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full">
                        Visited Sequence: [${frame.visited.join(' → ')}]
                    </div>
                </div>`;
        }

        if (frame.type === 'heap') {
            const coords = [
                [240, 38], [140, 108], [340, 108], [90, 180], [190, 180], [290, 180], [390, 180]
            ];
            const edges = [];
            const circles = [];
            frame.heap.forEach((val, idx) => {
                if (idx > 0 && coords[idx]) {
                    const par = Math.floor((idx - 1) / 2);
                    edges.push(`<line x1="${coords[par][0]}" y1="${coords[par][1]}" x2="${coords[idx][0]}" y2="${coords[idx][1]}" stroke="rgba(168,85,247,0.4)" stroke-width="2" />`);
                }
                if (coords[idx]) {
                    const active = (frame.activePair || []).includes(idx);
                    circles.push(`
                        <g>
                            <circle cx="${coords[idx][0]}" cy="${coords[idx][1]}" r="20" fill="${active ? 'rgba(34,211,238,0.3)' : 'rgba(15,23,42,0.92)'}" stroke="${active ? '#22d3ee' : '#a855f7'}" stroke-width="2.5"></circle>
                            <text x="${coords[idx][0]}" y="${coords[idx][1] + 5}" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-weight="700" font-size="13">${val}</text>
                        </g>`);
                }
            });
            const arrBoxes = frame.heap.length
                ? frame.heap.map((v, i) => `<span class="px-2.5 py-1 rounded-lg border ${(frame.activePair || []).includes(i) ? 'border-cyan-400 bg-cyan-500/20 text-white' : 'border-white/10 bg-white/5 text-slate-300'} font-mono text-xs">[${i}]: ${v}</span>`).join(' ')
                : '<span class="text-xs font-mono text-slate-500">Heap array empty</span>';
            return `
                <div class="flex flex-col items-center gap-3 py-2">
                    <svg viewBox="0 0 480 218" class="w-full max-w-md h-auto">${edges.join('')}${circles.join('')}</svg>
                    <div class="flex flex-wrap justify-center gap-1.5">${arrBoxes}</div>
                </div>`;
        }

        if (frame.type === 'recursion') {
            const stackHtml = frame.callStack.map(c => `<div class="px-2.5 py-1 rounded bg-indigo-500/15 border border-indigo-500/30 text-indigo-200 font-mono text-xs">${escapeHtml(c)}</div>`).join('');
            const resHtml = frame.results.map(r => `<span class="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 font-mono text-xs">${escapeHtml(r)}</span>`).join(' ');
            return `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 py-3">
                    <div class="p-3 rounded-xl bg-black/30 border border-white/10">
                        <div class="text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-2">Call Stack & Path</div>
                        <div class="space-y-1.5">${stackHtml}</div>
                        <div class="mt-3 text-xs font-mono text-cyan-300">Active Path: [${frame.path.join(', ')}]</div>
                    </div>
                    <div class="p-3 rounded-xl bg-black/30 border border-white/10">
                        <div class="text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-2">Collected Subsets (${frame.results.length})</div>
                        <div class="flex flex-wrap gap-1.5">${resHtml}</div>
                    </div>
                </div>`;
        }
        return '';
    }

    class SimulationPlayer {
        constructor(rootEl, { title = 'Interactive Simulation', frames = [], onReset = null } = {}) {
            this.root = rootEl;
            this.title = title;
            this.frames = frames;
            this.onReset = onReset;
            this.step = 0;
            this.speedLevel = 3;
            this.isPlaying = false;
            this.timer = null;
            this.reducedMotion = Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
            this.render();
        }

        setFrames(frames) {
            this.pause();
            this.frames = Array.isArray(frames) ? frames : [];
            this.step = 0;
            this.render();
        }

        play() {
            if (!this.frames.length) return;
            if (this.step >= this.frames.length - 1) this.step = 0;
            this.isPlaying = true;
            this.render();
            clearInterval(this.timer);
            const delay = this.reducedMotion ? 900 : (SPEED_MAP_MS[this.speedLevel] || 650);
            this.timer = setInterval(() => {
                if (this.step < this.frames.length - 1) {
                    this.step++;
                    this.render();
                } else {
                    this.pause();
                }
            }, delay);
        }

        pause() {
            this.isPlaying = false;
            clearInterval(this.timer);
            this.timer = null;
            this.render();
        }

        togglePlay() {
            if (this.isPlaying) this.pause();
            else this.play();
        }

        stepForward() {
            this.pause();
            if (this.step < this.frames.length - 1) {
                this.step++;
                this.render();
            }
        }

        stepBackward() {
            this.pause();
            if (this.step > 0) {
                this.step--;
                this.render();
            }
        }

        reset() {
            this.pause();
            this.step = 0;
            if (typeof this.onReset === 'function') this.onReset();
            this.render();
        }

        setSpeed(level) {
            const val = parseInt(level, 10);
            if (SPEED_MAP_MS[val]) {
                this.speedLevel = val;
                if (this.isPlaying) this.play();
                else this.render();
            }
        }

        destroy() {
            clearInterval(this.timer);
            this.timer = null;
        }

        render() {
            if (!this.root) return;
            const frame = this.frames[this.step] || null;
            const codeLines = (frame && frame.code ? frame.code : []).map((ln, idx) => {
                const active = frame && frame.pseudoLine === idx;
                return `<div class="px-2.5 py-0.5 rounded font-mono text-xs ${active ? 'bg-cyan-500/20 text-cyan-200 border-l-2 border-cyan-400' : 'text-slate-400'}">${escapeHtml(ln)}</div>`;
            }).join('');

            this.root.innerHTML = `
                <div class="rounded-2xl border border-cyan-500/20 bg-slate-950/80 p-4 space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                        <div class="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                            <i class="ph-fill ph-play-circle"></i> ${escapeHtml(this.title)}
                        </div>
                        <div class="text-xs font-mono text-slate-400">Step ${this.frames.length ? this.step + 1 : 0} / ${this.frames.length}</div>
                    </div>

                    <div class="min-h-[150px] bg-black/40 rounded-xl border border-white/5 px-3">
                        ${renderStageHtml(frame)}
                    </div>

                    <div class="px-3.5 py-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-xs text-slate-200 flex items-start gap-2">
                        <i class="ph-fill ph-info text-indigo-400 text-base shrink-0 mt-0.5"></i>
                        <span>${escapeHtml(frame ? frame.explanation : 'Ready to simulate.')}</span>
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="flex flex-wrap items-center gap-2">
                            <button type="button" data-act="play" class="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 hover:bg-cyan-500/30 transition cursor-pointer">
                                ${this.isPlaying ? 'Pause' : 'Play'}
                            </button>
                            <button type="button" data-act="back" ${this.step === 0 ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 disabled:opacity-40 cursor-pointer">Back</button>
                            <button type="button" data-act="fwd" ${this.step >= this.frames.length - 1 ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 disabled:opacity-40 cursor-pointer">Step</button>
                            <button type="button" data-act="reset" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 cursor-pointer">Reset</button>
                        </div>
                        <label class="flex items-center gap-2 text-xs font-mono text-slate-400">
                            <span>Speed</span>
                            <input type="range" min="1" max="5" value="${this.speedLevel}" data-act="speed" class="w-20 accent-cyan-400 cursor-pointer" />
                            <span class="w-9 text-cyan-300">${SPEED_LABELS[this.speedLevel]}</span>
                        </label>
                    </div>

                    ${codeLines ? `<div class="rounded-xl bg-black/50 border border-white/10 p-2.5 overflow-x-auto">${codeLines}</div>` : ''}
                </div>
            `;

            this.root.querySelector('[data-act="play"]')?.addEventListener('click', () => this.togglePlay());
            this.root.querySelector('[data-act="back"]')?.addEventListener('click', () => this.stepBackward());
            this.root.querySelector('[data-act="fwd"]')?.addEventListener('click', () => this.stepForward());
            this.root.querySelector('[data-act="reset"]')?.addEventListener('click', () => this.reset());
            this.root.querySelector('[data-act="speed"]')?.addEventListener('input', (e) => this.setSpeed(e.target.value));
        }
    }

    function createPresetSimulation(rootEl, visualType) {
        const type = String(visualType || '').toLowerCase();
        if (type === 'sliding-window') {
            return new SimulationPlayer(rootEl, {
                title: 'Sliding Window & Pointer Movement',
                frames: buildSlidingWindowFrames([2, 1, 5, 1, 3, 2], 3)
            });
        }
        if (type === 'linked-list') {
            return new SimulationPlayer(rootEl, {
                title: 'Linked List Pointer Rewiring (prev / curr / nxt)',
                frames: buildLinkedListReversalFrames([10, 20, 30, 40])
            });
        }
        if (type === 'stack-queue') {
            return new SimulationPlayer(rootEl, {
                title: 'Monotonic Stack Trace (Daily Temperatures)',
                frames: buildMonotonicStackFrames([73, 74, 75, 71, 69, 72, 76, 73])
            });
        }
        if (type === 'tree') {
            return new SimulationPlayer(rootEl, {
                title: 'Binary Tree / BST Inorder DFS Trace',
                frames: buildTreeTraversalFrames('inorder')
            });
        }
        if (type === 'heap') {
            return new SimulationPlayer(rootEl, {
                title: 'Binary Min-Heap Insert & Bubble-Up',
                frames: buildMinHeapFrames([24, 15, 30, 8, 19, 5])
            });
        }
        if (type === 'recursion') {
            return new SimulationPlayer(rootEl, {
                title: 'Recursion & Backtracking Subsets Call Tree',
                frames: buildBacktrackingSubsetsFrames([1, 2, 3])
            });
        }
        return null;
    }

    global.DSALabEngine = {
        SimulationPlayer,
        buildSlidingWindowFrames,
        buildLinkedListReversalFrames,
        buildMonotonicStackFrames,
        buildTreeTraversalFrames,
        buildMinHeapFrames,
        buildBacktrackingSubsetsFrames,
        createPresetSimulation
    };
})(window);
