import type { ReactNode } from "react";
import type { VisualId } from "@/types/dsa";
import { Arrow, Box, C, DiagramCard, Label, Node, Svg } from "./kit";

function ArrayVsList() {
  return (
    <Svg viewBox="0 0 360 210" label="Array versus linked list">
      <Label x={8} y={16} text="Array — one block, jump by index" anchor="start" fill={C.ink} size={12} />
      {[10, 20, 30, 40].map((v, i) => (
        <g key={v}>
          <Box x={16 + i * 84} y={28} w={72} h={36} text={String(v)} />
          <Label x={52 + i * 84} y={78} text={`[${i}]`} />
        </g>
      ))}
      <Label x={8} y={108} text="Linked list — scattered nodes, follow next" anchor="start" fill={C.ink} size={12} />
      <Node cx={48} cy={150} text="10" />
      <Arrow x1={66} y1={150} x2={108} y2={150} color={C.amber} />
      <Node cx={128} cy={150} text="20" />
      <Arrow x1={146} y1={150} x2={188} y2={168} color={C.amber} />
      <Node cx={210} cy={172} text="30" />
      <Arrow x1={226} y1={164} x2={268} y2={140} color={C.amber} />
      <Node cx={292} cy={136} text="40" tone="emerald" />
      <Label x={292} y={176} text="next → null" />
    </Svg>
  );
}

function HashMapDiagram() {
  return (
    <Svg viewBox="0 0 360 168" label="Hash map: key to bucket">
      <Box x={8} y={58} w={78} h={40} text="“cat”" tone="amber" />
      <Label x={104} y={72} text="hash()" anchor="start" fill={C.amber} />
      <Arrow x1={104} y1={82} x2={148} y2={82} color={C.amber} />
      <Box x={152} y={58} w={54} h={40} text="2" tone="emerald" />
      <Arrow x1={210} y1={82} x2={248} y2={82} />
      {[0, 1, 2, 3].map((b) => (
        <g key={b}>
          <Box x={252} y={12 + b * 38} w={96} h={32} text={b === 2 ? "cat: 3" : "—"} tone={b === 2 ? "emerald" : "slate"} sub={`bucket ${b}`} />
        </g>
      ))}
    </Svg>
  );
}

function StackLifo() {
  return (
    <Svg viewBox="0 0 360 176" label="Stack, last in first out">
      <Label x={70} y={18} text="push →" fill={C.amber} />
      <Arrow x1={78} y1={28} x2={78} y2={52} color={C.amber} />
      <Box x={28} y={56} w={100} h={32} text="C" tone="amber" />
      <Box x={28} y={92} w={100} h={32} text="B" />
      <Box x={28} y={128} w={100} h={32} text="A" />
      <Label x={150} y={78} text="top" anchor="start" fill={C.amber} />
      <Arrow x1={200} y1={72} x2={156} y2={72} color={C.emerald} />
      <Label x={210} y={76} text="pop returns C" anchor="start" fill={C.emerald} />
      <Label x={180} y={120} text="Last in, first out" anchor="start" fill={C.ink} size={13} />
    </Svg>
  );
}

function QueueFifo() {
  return (
    <Svg viewBox="0 0 360 120" label="Queue, first in first out">
      <Label x={8} y={28} text="front" anchor="start" fill={C.emerald} />
      <Label x={250} y={28} text="back" anchor="start" fill={C.amber} />
      <Box x={8} y={40} w={70} h={40} text="A" tone="emerald" />
      <Box x={86} y={40} w={70} h={40} text="B" />
      <Box x={164} y={40} w={70} h={40} text="C" />
      <Arrow x1={248} y1={60} x2={286} y2={60} color={C.amber} />
      <Label x={300} y={56} text="enqueue" anchor="start" fill={C.amber} />
      <Arrow x1={40} y1={92} x2={8} y2={92} color={C.emerald} />
      <Label x={48} y={100} text="dequeue A" anchor="start" fill={C.emerald} />
    </Svg>
  );
}

function MinHeap() {
  return (
    <Svg viewBox="0 0 360 220" label="Min-heap tree and array">
      <Label x={8} y={16} text="Tree" anchor="start" fill={C.ink} size={12} />
      <Node cx={90} cy={40} text="1" tone="emerald" />
      <line x1={78} y1={52} x2={52} y2={78} stroke={C.line} />
      <line x1={102} y1={52} x2={128} y2={78} stroke={C.line} />
      <Node cx={46} cy={92} text="3" />
      <Node cx={134} cy={92} text="2" />
      <line x1={36} y1={104} x2={22} y2={128} stroke={C.line} />
      <line x1={56} y1={104} x2={70} y2={128} stroke={C.line} />
      <Node cx={18} cy={144} text="7" />
      <Node cx={74} cy={144} text="4" />
      <Label x={190} y={16} text="Same heap as an array" anchor="start" fill={C.ink} size={12} />
      {[
        ["0", "1"],
        ["1", "3"],
        ["2", "2"],
        ["3", "7"],
        ["4", "4"],
      ].map(([i, v], n) => (
        <g key={i}>
          <Box x={190} y={28 + n * 36} w={70} h={30} text={v} tone={n === 0 ? "emerald" : "slate"} />
          <Label x={272} y={48 + n * 36} text={`i=${i}`} anchor="start" />
        </g>
      ))}
      <Label x={8} y={206} text="parent(i) = (i−1)//2 · children 2i+1, 2i+2" anchor="start" />
    </Svg>
  );
}

function BinaryTreeDiagram() {
  return (
    <Svg viewBox="0 0 360 170" label="Binary search tree">
      <Node cx={180} cy={28} text="8" tone="amber" />
      <line x1={166} y1={40} x2={110} y2={68} stroke={C.line} />
      <line x1={194} y1={40} x2={250} y2={68} stroke={C.line} />
      <Node cx={100} cy={82} text="3" />
      <Node cx={260} cy={82} text="10" tone="emerald" />
      <line x1={88} y1={94} x2={52} y2={122} stroke={C.line} />
      <line x1={112} y1={94} x2={148} y2={122} stroke={C.line} />
      <line x1={248} y1={94} x2={220} y2={122} stroke={C.line} />
      <Node cx={44} cy={136} text="1" />
      <Node cx={156} cy={136} text="6" />
      <Node cx={216} cy={136} text="9" tone="emerald" />
      <Label x={180} y={164} text="left < node < right · search for 9 walks right, right" />
    </Svg>
  );
}

function TrieDiagram() {
  return (
    <Svg viewBox="0 0 360 200" label="Trie of to, tea and ten">
      <Node cx={180} cy={24} text="·" tone="amber" />
      <Arrow x1={180} y1={40} x2={180} y2={62} />
      <Node cx={180} cy={78} text="t" />
      <Arrow x1={168} y1={90} x2={100} y2={112} />
      <Arrow x1={192} y1={90} x2={250} y2={112} />
      <Node cx={90} cy={128} text="o" tone="emerald" />
      <Node cx={260} cy={128} text="e" />
      <Label x={90} y={160} text="end ✓" fill={C.emerald} />
      <Arrow x1={248} y1={140} x2={210} y2={162} />
      <Arrow x1={272} y1={140} x2={310} y2={162} />
      <Node cx={200} cy={176} text="a" tone="emerald" />
      <Node cx={320} cy={176} text="n" tone="emerald" />
      <Label x={8} y={196} text="Green = end of a word: to, tea, ten" anchor="start" fill={C.emerald} />
    </Svg>
  );
}

function GraphRepr() {
  return (
    <Svg viewBox="0 0 360 200" label="Adjacency matrix versus list">
      <Label x={8} y={16} text="Matrix" anchor="start" fill={C.ink} size={12} />
      <Label x={200} y={16} text="List" anchor="start" fill={C.ink} size={12} />
      {["0", "1", "2"].map((h, i) => (
        <Label key={h} x={46 + i * 28} y={34} text={h} />
      ))}
      {[
        [0, 1, 1],
        [1, 0, 1],
        [1, 1, 0],
      ].map((row, r) => (
        <g key={r}>
          <Label x={22} y={54 + r * 28} text={String(r)} />
          {row.map((v, c) => (
            <Box key={c} x={32 + c * 28} y={40 + r * 28} w={24} h={24} text={String(v)} tone={v ? "emerald" : "slate"} />
          ))}
        </g>
      ))}
      <Node cx={220} cy={56} text="0" />
      <Node cx={300} cy={56} text="1" />
      <Node cx={260} cy={130} text="2" />
      <Arrow x1={236} y1={56} x2={282} y2={56} color={C.emerald} />
      <Arrow x1={228} y1={70} x2={248} y2={114} color={C.emerald} />
      <Arrow x1={292} y1={70} x2={272} y2={114} color={C.emerald} />
      <Label x={200} y={168} text="0: 1, 2" anchor="start" />
      <Label x={200} y={184} text="1: 0, 2" anchor="start" />
      <Label x={200} y={198} text="2: 0, 1" anchor="start" />
    </Svg>
  );
}

function UnionFindDiagram() {
  return (
    <Svg viewBox="0 0 360 150" label="Union-find parent forest">
      <Node cx={70} cy={36} text="A" tone="emerald" />
      <Node cx={40} cy={100} text="B" />
      <Node cx={100} cy={100} text="C" />
      <Arrow x1={46} y1={86} x2={60} y2={50} color={C.amber} />
      <Arrow x1={96} y1={86} x2={80} y2={50} color={C.amber} />
      <Label x={70} y={138} text="parent of B, C is A" />
      <Node cx={250} cy={36} text="D" tone="amber" />
      <Node cx={290} cy={100} text="E" />
      <Arrow x1={284} y1={86} x2={258} y2={50} color={C.amber} />
      <Label x={270} y={138} text="separate group" />
    </Svg>
  );
}

function TwoPointers() {
  return (
    <Svg viewBox="0 0 360 120" label="Two pointers moving inward">
      {[1, 3, 4, 6, 8, 11].map((v, i) => (
        <Box key={v} x={12 + i * 56} y={40} w={48} h={36} text={String(v)} tone={i === 0 || i === 5 ? "amber" : "slate"} />
      ))}
      <Label x={36} y={28} text="L →" fill={C.amber} />
      <Label x={316} y={28} text="← R" fill={C.amber} />
      <Label x={180} y={104} text="sum too small? move L. too big? move R." />
    </Svg>
  );
}

function FastSlow() {
  return (
    <Svg viewBox="0 0 360 140" label="Fast and slow pointers">
      <Node cx={40} cy={60} text="1" />
      <Node cx={110} cy={60} text="2" tone="amber" />
      <Node cx={180} cy={60} text="3" />
      <Node cx={250} cy={60} text="4" tone="emerald" />
      <Node cx={180} cy={112} text="5" />
      <Arrow x1={56} y1={60} x2={92} y2={60} />
      <Arrow x1={126} y1={60} x2={162} y2={60} />
      <Arrow x1={196} y1={60} x2={232} y2={60} />
      <Arrow x1={250} y1={76} x2={196} y2={104} />
      <Arrow x1={164} y1={112} x2={126} y2={74} color={C.rose} />
      <Label x={110} y={36} text="slow 1×" fill={C.amber} />
      <Label x={250} y={36} text="fast 2×" fill={C.emerald} />
      <Label x={180} y={136} text="They meet only if the list loops" />
    </Svg>
  );
}

function SlidingWindow() {
  return (
    <Svg viewBox="0 0 360 110" label="Sliding window over an array">
      {["a", "b", "c", "a", "b"].map((v, i) => (
        <Box key={i} x={16 + i * 66} y={36} w={56} h={36} text={v} tone={i >= 1 && i <= 3 ? "emerald" : "slate"} />
      ))}
      <rect x={78} y={28} width={186} height={52} rx={8} fill="none" stroke={C.amber} strokeWidth={2} />
      <Label x={90} y={22} text="L" fill={C.amber} />
      <Label x={250} y={22} text="R" fill={C.amber} />
      <Label x={180} y={100} text="window [L … R] grows right, shrinks left" />
    </Svg>
  );
}

function MonotonicStack() {
  const bars = [2, 1, 5, 3, 4];
  return (
    <Svg viewBox="0 0 360 150" label="Monotonic stack next greater">
      {bars.map((v, i) => {
        const h = v * 16;
        const popped = i < 2;
        return (
          <g key={i}>
            <rect x={24 + i * 64} y={120 - h} width={40} height={h} rx={4} fill={i === 2 ? C.emeraldFill : popped ? C.roseFill : C.slateFill} stroke={i === 2 ? C.emerald : popped ? C.rose : C.line} />
            <Label x={44 + i * 64} y={136} text={String(v)} fill={C.ink} />
          </g>
        );
      })}
      <Label x={180} y={18} text="5 is warmer than 1 and 2 — both pop" fill={C.ink} size={12} />
    </Svg>
  );
}

function GridTraversal() {
  const cells = [
    [1, 1, 0, 0],
    [0, 1, 1, 0],
    [0, 0, 1, 0],
    [1, 0, 0, 0],
  ];
  return (
    <Svg viewBox="0 0 360 200" label="4 by 4 grid traversal">
      {cells.map((row, r) =>
        row.map((v, c) => (
          <g key={`${r}-${c}`}>
            <Box x={16 + c * 42} y={16 + r * 42} w={36} h={36} text={String(v)} tone={r === 1 && c === 1 ? "amber" : v && r <= 2 && c <= 2 ? "emerald" : "slate"} />
            <Label x={34 + c * 42} y={12 + r * 42} text={`${r},${c}`} size={8} />
          </g>
        )),
      )}
      <Label x={220} y={40} text="from (1,1)" anchor="start" fill={C.amber} />
      <Label x={220} y={62} text="↑ up" anchor="start" />
      <Label x={220} y={80} text="↓ down" anchor="start" />
      <Label x={220} y={98} text="← left" anchor="start" />
      <Label x={220} y={116} text="→ right" anchor="start" />
      <Label x={8} y={196} text="Green = visited land · check bounds first" anchor="start" />
    </Svg>
  );
}

function BinarySearchDiagram() {
  return (
    <Svg viewBox="0 0 360 110" label="Binary search L mid R">
      {[1, 3, 5, 7, 9, 11, 13].map((v, i) => (
        <Box key={v} x={8 + i * 50} y={40} w={44} h={36} text={String(v)} tone={i === 3 ? "amber" : i < 2 || i > 5 ? "slate" : "emerald"} />
      ))}
      <Label x={30} y={28} text="L" fill={C.sky} />
      <Label x={158} y={28} text="Mid" fill={C.amber} />
      <Label x={308} y={28} text="R" fill={C.sky} />
      <Label x={180} y={100} text="target 11 is bigger than mid 7 → search right half" />
    </Svg>
  );
}

function Backtracking() {
  return (
    <Svg viewBox="0 0 360 180" label="Backtracking decision tree">
      <Node cx={180} cy={22} text="[]" tone="amber" />
      <Arrow x1={168} y1={36} x2={90} y2={62} />
      <Arrow x1={192} y1={36} x2={270} y2={62} />
      <Node cx={80} cy={78} text="[1]" tone="emerald" />
      <Node cx={280} cy={78} text="[]" />
      <Arrow x1={70} y1={92} x2={40} y2={118} color={C.emerald} />
      <Arrow x1={90} y1={92} x2={120} y2={118} />
      <Node cx={32} cy={134} text="[1,2]" tone="emerald" />
      <Node cx={128} cy={134} text="[1]" />
      <Label x={180} y={168} text="Choose → explore → unchoose (walk back up)" />
    </Svg>
  );
}

function FrequencyMap() {
  return (
    <Svg viewBox="0 0 360 120" label="Frequency map">
      {["a", "b", "a", "c", "a"].map((v, i) => (
        <Box key={i} x={12 + i * 40} y={16} w={34} h={32} text={v} />
      ))}
      <Arrow x1={220} y1={32} x2={250} y2={32} color={C.amber} />
      <Box x={256} y={8} w={96} h={28} text="a → 3" tone="emerald" />
      <Box x={256} y={42} w={96} h={28} text="b → 1" />
      <Box x={256} y={76} w={96} h={28} text="c → 1" />
    </Svg>
  );
}

function PrefixSum() {
  return (
    <Svg viewBox="0 0 360 120" label="Prefix sums">
      <Label x={8} y={28} text="nums" anchor="start" />
      {[2, 1, 3, 4].map((v, i) => (
        <Box key={i} x={56 + i * 72} y={12} w={60} h={30} text={String(v)} />
      ))}
      <Label x={8} y={78} text="prefix" anchor="start" />
      {[0, 2, 3, 6, 10].map((v, i) => (
        <Box key={i} x={48 + i * 60} y={62} w={50} h={30} text={String(v)} tone={i === 1 || i === 4 ? "amber" : "slate"} />
      ))}
      <Label x={180} y={112} text="sum(1..3) = prefix[4] − prefix[1] = 8" />
    </Svg>
  );
}

function HashSetDiagram() {
  return (
    <Svg viewBox="0 0 360 90" label="Hash set membership">
      <Box x={8} y={24} w={70} h={40} text="7 ?" tone="amber" />
      <Arrow x1={82} y1={44} x2={120} y2={44} />
      <Box x={124} y={16} w={100} h={56} text="{2, 7, 9}" tone="emerald" />
      <Label x={240} y={48} text="7 is in the set" anchor="start" fill={C.emerald} size={12} />
    </Svg>
  );
}

function Brackets() {
  return (
    <Svg viewBox="0 0 360 130" label="Matching brackets stack">
      <Label x={8} y={24} text="read  (  [  ]  )" anchor="start" fill={C.ink} size={13} />
      <Box x={20} y={48} w={56} h={32} text="[" tone="amber" />
      <Box x={20} y={84} w={56} h={32} text="(" />
      <Label x={96} y={70} text="] matches the top [" anchor="start" fill={C.emerald} size={12} />
      <Label x={96} y={108} text="then ) matches (" anchor="start" />
    </Svg>
  );
}

function TopoSort() {
  return (
    <Svg viewBox="0 0 360 140" label="Topological sort">
      <Node cx={40} cy={40} text="0" tone="emerald" />
      <Node cx={140} cy={40} text="1" />
      <Node cx={240} cy={40} text="2" />
      <Node cx={140} cy={110} text="3" />
      <Arrow x1={56} y1={40} x2={122} y2={40} />
      <Arrow x1={156} y1={40} x2={222} y2={40} />
      <Arrow x1={140} y1={56} x2={140} y2={92} />
      <Label x={40} y={78} text="need 0" fill={C.emerald} />
      <Label x={180} y={132} text="Take 0 first, then whoever just hit zero needs" />
    </Svg>
  );
}

function TreeDfs() {
  return (
    <Svg viewBox="0 0 360 150" label="Tree DFS visit order">
      <Node cx={180} cy={24} text="1" tone="emerald" />
      <line x1={168} y1={36} x2={110} y2={64} stroke={C.line} />
      <line x1={192} y1={36} x2={250} y2={64} stroke={C.line} />
      <Node cx={100} cy={78} text="2" tone="emerald" />
      <Node cx={260} cy={78} text="3" tone="amber" />
      <Node cx={60} cy={126} text="4" />
      <Node cx={140} cy={126} text="5" />
      <line x1={90} y1={90} x2={68} y2={112} stroke={C.line} />
      <line x1={110} y1={90} x2={132} y2={112} stroke={C.line} />
      <Label x={180} y={148} text="preorder: 1, 2, 4, 5, then 3" />
    </Svg>
  );
}

function TreeBfs() {
  return (
    <Svg viewBox="0 0 360 140" label="Tree level order">
      <Node cx={180} cy={22} text="1" tone="emerald" />
      <Node cx={100} cy={70} text="2" tone="amber" />
      <Node cx={260} cy={70} text="3" tone="amber" />
      <Node cx={60} cy={116} text="4" />
      <Node cx={140} cy={116} text="5" />
      <Label x={8} y={28} text="L0" anchor="start" fill={C.emerald} />
      <Label x={8} y={76} text="L1" anchor="start" fill={C.amber} />
      <Label x={8} y={122} text="L2" anchor="start" />
    </Svg>
  );
}

function TopK() {
  return (
    <Svg viewBox="0 0 360 110" label="Min heap of size K">
      <Label x={8} y={18} text="K = 2 largest so far" anchor="start" fill={C.ink} size={12} />
      <Node cx={70} cy={52} text="5" tone="emerald" />
      <Node cx={40} cy={90} text="9" />
      <Node cx={100} cy={90} text="7" />
      <Label x={150} y={56} text="A new 3 is smaller than 5 → ignore" anchor="start" />
      <Label x={150} y={78} text="A new 8 replaces 5, then bubble" anchor="start" fill={C.amber} />
    </Svg>
  );
}

function TwoHeaps() {
  return (
    <Svg viewBox="0 0 360 120" label="Two heaps for a median">
      <Label x={70} y={18} text="low half (max)" fill={C.ink} />
      <Label x={250} y={18} text="high half (min)" fill={C.ink} />
      <Node cx={70} cy={50} text="4" tone="amber" />
      <Node cx={40} cy={92} text="1" />
      <Node cx={100} cy={92} text="3" />
      <Node cx={250} cy={50} text="6" tone="emerald" />
      <Node cx={220} cy={92} text="8" />
      <Node cx={280} cy={92} text="9" />
      <Label x={180} y={70} text="median" />
    </Svg>
  );
}

function KWayMerge() {
  return (
    <Svg viewBox="0 0 360 120" label="K-way merge heads">
      {[
        ["1", "4", "7"],
        ["2", "5", "8"],
        ["3", "6", "9"],
      ].map((row, r) =>
        row.map((v, c) => (
          <Box key={`${r}-${c}`} x={16 + c * 70} y={12 + r * 34} w={56} h={28} text={v} tone={c === 0 ? "amber" : "slate"} />
        )),
      )}
      <Label x={250} y={60} text="only heads" anchor="start" fill={C.amber} />
      <Label x={250} y={78} text="compete" anchor="start" />
    </Svg>
  );
}

function Permutations() {
  return (
    <Svg viewBox="0 0 360 100" label="Permutations use a used array">
      {["1", "2", "3"].map((v, i) => (
        <Box key={v} x={20 + i * 70} y={20} w={56} h={36} text={v} tone={i === 0 ? "emerald" : "slate"} />
      ))}
      <Label x={48} y={78} text="used" fill={C.emerald} />
      <Label x={118} y={78} text="free" />
      <Label x={188} y={78} text="free" />
      <Label x={250} y={42} text="order matters" anchor="start" fill={C.ink} size={12} />
    </Svg>
  );
}

function Dp1d() {
  return (
    <Svg viewBox="0 0 360 80" label="1D DP table">
      {["0", "1", "1", "2", "3"].map((v, i) => (
        <g key={i}>
          <Box x={16 + i * 66} y={20} w={54} h={36} text={v} tone={i === 4 ? "amber" : "emerald"} />
          <Label x={43 + i * 66} y={72} text={`dp[${i}]`} />
        </g>
      ))}
    </Svg>
  );
}

function DpGrid() {
  return (
    <Svg viewBox="0 0 360 140" label="2D grid DP">
      {[
        ["1", "1", "1"],
        ["1", "2", "3"],
        ["1", "3", "6"],
      ].map((row, r) =>
        row.map((v, c) => (
          <Box key={`${r}-${c}`} x={90 + c * 60} y={12 + r * 40} w={50} h={32} text={v} tone={r === 2 && c === 2 ? "amber" : "slate"} />
        )),
      )}
      <Label x={180} y={136} text="cell = from above + from left" />
    </Svg>
  );
}

function DpKnapsack() {
  return (
    <Svg viewBox="0 0 360 90" label="Take or skip">
      <Node cx={80} cy={40} text="item" tone="amber" />
      <Arrow x1={96} y1={32} x2={160} y2={20} color={C.emerald} />
      <Arrow x1={96} y1={48} x2={160} y2={64} />
      <Box x={164} y={4} w={120} h={28} text="take it" tone="emerald" />
      <Box x={164} y={52} w={120} h={28} text="skip it" />
      <Label x={300} y={48} text="keep best" anchor="start" />
    </Svg>
  );
}

function Intervals({ greedy }: { greedy?: boolean }) {
  const rows = greedy
    ? [
        [10, 70, "emerald"],
        [80, 50, "slate"],
        [140, 90, "rose"],
      ]
    : [
        [20, 90, "emerald"],
        [70, 80, "amber"],
        [200, 60, "slate"],
      ];
  return (
    <Svg viewBox="0 0 360 120" label={greedy ? "Sort by end" : "Sort by start"}>
      {rows.map(([x, w, tone], i) => (
        <rect key={i} x={Number(x)} y={16 + i * 28} width={Number(w)} height={18} rx={4} fill={tone === "emerald" ? C.emeraldFill : tone === "amber" ? C.amberFill : tone === "rose" ? C.roseFill : C.slateFill} stroke={tone === "emerald" ? C.emerald : tone === "amber" ? C.amber : tone === "rose" ? C.rose : C.line} />
      ))}
      <Label x={180} y={112} text={greedy ? "Keep the one that ends first" : "Overlap? stretch the last end"} />
    </Svg>
  );
}

function BinarySearchAnswer() {
  return (
    <Svg viewBox="0 0 360 90" label="Binary search on the answer">
      {[2, 3, 4, 5, 6, 7].map((v, i) => (
        <Box key={v} x={12 + i * 56} y={28} w={48} h={32} text={String(v)} tone={v <= 4 ? "rose" : v === 5 ? "emerald" : "slate"} />
      ))}
      <Label x={180} y={16} text="guess the speed" />
      <Label x={180} y={80} text="too slow ✗ · first speed that works ✓" />
    </Svg>
  );
}

const DIAGRAMS: Record<VisualId, { title: string; render: () => ReactNode }> = {
  "array-vs-list": { title: "Array vs linked list", render: ArrayVsList },
  "hash-map": { title: "Key → hash → bucket", render: HashMapDiagram },
  "stack-lifo": { title: "Stack · last in, first out", render: StackLifo },
  "queue-fifo": { title: "Queue · first in, first out", render: QueueFifo },
  "min-heap": { title: "Min-heap tree and its array", render: MinHeap },
  "binary-tree": { title: "Binary search tree", render: BinaryTreeDiagram },
  trie: { title: "Trie with end-of-word marks", render: TrieDiagram },
  "graph-repr": { title: "Matrix vs list", render: GraphRepr },
  "union-find": { title: "Parent-pointer forest", render: UnionFindDiagram },
  "frequency-map": { title: "Count, then read the counts", render: FrequencyMap },
  "prefix-sum": { title: "Prefix sums", render: PrefixSum },
  "hash-set": { title: "Is it already there?", render: HashSetDiagram },
  "two-pointers": { title: "Two pointers close in", render: TwoPointers },
  "fast-slow": { title: "Slow walks, fast runs", render: FastSlow },
  "sliding-window": { title: "A window over the array", render: SlidingWindow },
  "matching-brackets": { title: "Last opened, first closed", render: Brackets },
  "monotonic-stack": { title: "A taller bar answers shorter ones", render: MonotonicStack },
  "binary-search": { title: "Cut the search space in half", render: BinarySearchDiagram },
  "binary-search-answer": { title: "Guess a value, then check it", render: BinarySearchAnswer },
  "grid-traversal": { title: "4×4 grid, four directions", render: GridTraversal },
  "topo-sort": { title: "Take what has no blockers", render: TopoSort },
  "tree-dfs": { title: "Depth first", render: TreeDfs },
  "tree-bfs": { title: "Level by level", render: TreeBfs },
  "top-k": { title: "Heap of size K", render: TopK },
  "two-heaps": { title: "Two halves, two tops", render: TwoHeaps },
  "k-way-merge": { title: "Only the heads can be next", render: KWayMerge },
  backtracking: { title: "Choose, explore, unchoose", render: Backtracking },
  permutations: { title: "used[] tracks order", render: Permutations },
  "dp-1d": { title: "Each answer uses earlier answers", render: Dp1d },
  "dp-grid": { title: "Grid paths", render: DpGrid },
  "dp-knapsack": { title: "Take or skip", render: DpKnapsack },
  "sort-by-start": { title: "Sort by start, then merge", render: () => Intervals({}) },
  "sort-by-end": { title: "Sort by end to keep the most", render: () => Intervals({ greedy: true }) },
};

export function VisualDiagram({ id }: { id: VisualId }) {
  const d = DIAGRAMS[id];
  return <DiagramCard title={d.title}>{d.render()}</DiagramCard>;
}
