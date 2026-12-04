
/* ============================================================
   ASHOK I GADAD - DSA MASTERY HUB
   Complete DSA Placement Preparation Roadmap
   3 Priorities | 26 Topic Groups | Java Focus

   Features:
   - Complete DSA syllabus
   - Priority 1, 2 and 3
   - Search concepts
   - Filter by priority
   - Filter by completion status
   - Individual concept checkboxes
   - Overall progress tracking
   - Priority-wise progress
   - LocalStorage progress saving
   - Reset progress
============================================================ */


/* ============================================================
   1. COMPLETE DSA SYLLABUS
============================================================ */

const syllabus = [

/* ================= PRIORITY 1 ================= */

{
    priority: 1,
    title: "Java Programming Fundamentals",
    description: "Build the Java foundation required for DSA and coding interviews.",
    concepts: [
        "Introduction to Java",
        "JDK, JRE and JVM",
        "Java program structure",
        "Compilation and execution",
        "Bytecode",
        "main() method",
        "System.out.println()",
        "Variables and constants",
        "Primitive data types",
        "Non-primitive data types",
        "Type casting",
        "Type conversion",
        "Operators",
        "Arithmetic operators",
        "Relational operators",
        "Logical operators",
        "Assignment operators",
        "Increment and decrement operators",
        "Bitwise operators",
        "Conditional statements",
        "if statement",
        "if-else statement",
        "else-if ladder",
        "Nested if",
        "switch statement",
        "Loops",
        "for loop",
        "while loop",
        "do-while loop",
        "Nested loops",
        "break and continue",
        "Pattern programming",
        "Methods and functions",
        "Method parameters",
        "Return types",
        "Method overloading",
        "Variable scope",
        "Local and instance variables",
        "Static and non-static members",
        "Arrays in Java",
        "One-dimensional arrays",
        "Two-dimensional arrays",
        "Jagged arrays",
        "Strings",
        "String methods",
        "String immutability",
        "StringBuilder",
        "StringBuffer",
        "Input using Scanner",
        "Command-line arguments",
        "Classes and objects",
        "Constructors",
        "Default and parameterized constructors",
        "this keyword",
        "static keyword",
        "final keyword",
        "Inheritance",
        "Polymorphism",
        "Method overriding",
        "Encapsulation",
        "Abstraction",
        "Interfaces",
        "Abstract classes",
        "Access modifiers",
        "Packages",
        "Exception handling",
        "try, catch and finally",
        "throw and throws",
        "Collections Framework",
        "ArrayList",
        "LinkedList",
        "HashSet",
        "HashMap",
        "TreeSet",
        "TreeMap",
        "Stack",
        "Queue",
        "PriorityQueue",
        "Iterator",
        "Comparable and Comparator",
        "Generics",
        "Wrapper classes",
        "Autoboxing and unboxing"
    ]
},

{
    priority: 1,
    title: "Time and Space Complexity",
    description: "Understand the efficiency of algorithms.",
    concepts: [
        "What is an algorithm?",
        "What is time complexity?",
        "What is space complexity?",
        "Best-case complexity",
        "Average-case complexity",
        "Worst-case complexity",
        "Big O notation",
        "Big Omega notation",
        "Big Theta notation",
        "Constant time O(1)",
        "Logarithmic time O(log n)",
        "Linear time O(n)",
        "Linearithmic time O(n log n)",
        "Quadratic time O(n²)",
        "Cubic time O(n³)",
        "Exponential time O(2^n)",
        "Factorial time O(n!)",
        "Complexity of loops",
        "Complexity of nested loops",
        "Consecutive loops",
        "Logarithmic loops",
        "Recursive time complexity",
        "Recurrence relations",
        "Recursion tree method",
        "Master theorem",
        "Auxiliary space",
        "In-place algorithms",
        "Amortized analysis",
        "Comparing algorithm efficiency"
    ]
},

{
    priority: 1,
    title: "Arrays",
    description: "Master array operations and frequently asked array problems.",
    concepts: [
        "Introduction to arrays",
        "Array declaration and initialization",
        "Array traversal",
        "Array input and output",
        "Array insertion",
        "Array deletion",
        "Array updating",
        "Array searching",
        "Array copying",
        "Array cloning",
        "Array reversal",
        "Left rotation",
        "Right rotation",
        "Rotation by K positions",
        "Find maximum element",
        "Find minimum element",
        "Find second largest element",
        "Find second smallest element",
        "Find missing number",
        "Find duplicate elements",
        "Remove duplicates from sorted array",
        "Move zeroes to the end",
        "Remove a specific element",
        "Merge two sorted arrays",
        "Intersection of arrays",
        "Union of arrays",
        "Check if array is sorted",
        "Sort an array of 0s, 1s and 2s",
        "Two Sum problem",
        "Three Sum problem",
        "Four Sum problem",
        "Maximum subarray sum",
        "Kadane's algorithm",
        "Maximum product subarray",
        "Product of array except self",
        "Best time to buy and sell stock",
        "Majority element",
        "Majority element II",
        "Leaders in an array",
        "Longest consecutive sequence",
        "Next permutation",
        "Merge intervals",
        "Insert interval",
        "Non-overlapping intervals",
        "Trapping rain water",
        "Container with most water",
        "Maximum difference between elements",
        "Subarray problems",
        "Matrix representation",
        "Matrix traversal",
        "Matrix transpose",
        "Matrix rotation",
        "Spiral matrix",
        "Search in a 2D matrix",
        "Set matrix zeroes"
    ]
},

{
    priority: 1,
    title: "Subarrays and Subsequences",
    description: "Learn continuous and non-continuous array patterns.",
    concepts: [
        "What is a subarray?",
        "What is a subsequence?",
        "Difference between subarray and subsequence",
        "Generate all subarrays",
        "Generate all subsequences",
        "Number of subarrays formula n(n+1)/2",
        "Maximum subarray sum",
        "Minimum subarray sum",
        "Maximum product subarray",
        "Subarray with given sum",
        "Longest subarray with sum K",
        "Count subarrays with sum K",
        "Subarray with zero sum",
        "Largest subarray with zero sum",
        "Subarray with equal number of 0s and 1s",
        "Subarrays divisible by K",
        "Longest subarray with equal 0s and 1s",
        "Count subarrays with XOR K",
        "Maximum sum of fixed-size subarray",
        "Minimum size subarray sum",
        "Prefix sum and subarray combination",
        "HashMap and subarray combination",
        "Sliding window and subarray combination",
        "Subsequence generation using recursion",
        "Longest increasing subsequence introduction"
    ]
},

{
    priority: 1,
    title: "Prefix Sum and Difference Arrays",
    description: "Solve range queries and cumulative sum problems efficiently.",
    concepts: [
        "Introduction to prefix sum",
        "Prefix sum construction",
        "Prefix sum array",
        "Range sum queries",
        "Subarray sum using prefix sum",
        "Prefix sum with negative numbers",
        "Multiple range queries",
        "Prefix sum with HashMap",
        "Longest subarray using prefix sum",
        "Count subarrays with given sum",
        "2D prefix sum",
        "2D matrix range sum queries",
        "Difference array technique",
        "Range update queries",
        "Difference array for multiple updates",
        "Prefix XOR",
        "Range XOR queries",
        "Prefix and suffix arrays",
        "Product prefix and suffix",
        "Combining prefix sum with sliding window"
    ]
},

{
    priority: 1,
    title: "Searching Algorithms",
    description: "Learn linear, binary and binary-search-on-answer techniques.",
    concepts: [
        "What is searching?",
        "Linear search",
        "Binary search",
        "Binary search implementation",
        "Binary search using recursion",
        "Binary search using iteration",
        "First occurrence of an element",
        "Last occurrence of an element",
        "Count occurrences",
        "Lower bound",
        "Upper bound",
        "Floor and ceiling",
        "Search insert position",
        "Search in rotated sorted array",
        "Search in rotated array with duplicates",
        "Find minimum in rotated sorted array",
        "Find peak element",
        "Find single element in sorted array",
        "Search in 2D matrix",
        "Allocate minimum number of pages",
        "Book allocation problem",
        "Aggressive cows problem",
        "Koko eating bananas",
        "Minimum days to make bouquets",
        "Split array largest sum",
        "Capacity to ship packages",
        "Find square root using binary search",
        "Nth root using binary search",
        "Median of two sorted arrays",
        "Kth element of two sorted arrays",
        "Binary search on answer",
        "Binary search on a range"
    ]
},

{
    priority: 1,
    title: "Sorting Algorithms",
    description: "Understand sorting techniques and their time complexities.",
    concepts: [
        "Introduction to sorting",
        "Stable and unstable sorting",
        "In-place and out-of-place sorting",
        "Comparison-based sorting",
        "Non-comparison sorting",
        "Bubble sort",
        "Selection sort",
        "Insertion sort",
        "Merge sort",
        "Quick sort",
        "Heap sort",
        "Counting sort",
        "Radix sort",
        "Bucket sort",
        "Tim sort introduction",
        "Sorting using Java Arrays.sort()",
        "Sorting primitive arrays",
        "Sorting objects",
        "Custom Comparator",
        "Comparable interface",
        "Sort in ascending order",
        "Sort in descending order",
        "Sort strings",
        "Sort a 2D array",
        "Sort by frequency",
        "Sort by custom conditions",
        "Merge two sorted arrays",
        "Merge overlapping intervals",
        "Count inversions",
        "Reverse pairs",
        "Kth largest and smallest using sorting"
    ]
},

{
    priority: 1,
    title: "Hashing - HashMap and HashSet",
    description: "Use hashing for fast lookup, frequency counting and duplicates.",
    concepts: [
        "Introduction to hashing",
        "Hash functions",
        "Hash collisions",
        "Collision handling",
        "HashMap in Java",
        "HashSet in Java",
        "Frequency counting",
        "Frequency map",
        "Find duplicates",
        "Find unique elements",
        "First non-repeating element",
        "Two Sum using HashMap",
        "Subarray sum equals K",
        "Longest consecutive sequence",
        "Group anagrams",
        "Valid anagram",
        "Intersection of arrays",
        "Union of arrays",
        "Count distinct elements",
        "Longest substring without repeating characters",
        "Longest subarray with zero sum",
        "Count subarrays with XOR K",
        "Equal 0s and 1s",
        "Subarrays divisible by K",
        "HashMap iteration",
        "HashSet operations",
        "HashMap time complexity",
        "HashMap and custom objects"
    ]
},

{
    priority: 1,
    title: "Two Pointers",
    description: "Solve array and string problems using two moving indexes.",
    concepts: [
        "Introduction to two pointers",
        "Opposite-direction pointers",
        "Same-direction pointers",
        "Fast and slow pointers",
        "Pair sum in sorted array",
        "Two Sum in sorted array",
        "Three Sum",
        "Four Sum",
        "Remove duplicates from sorted array",
        "Remove a specific element",
        "Move zeroes",
        "Reverse an array",
        "Reverse a string",
        "Check palindrome",
        "Valid palindrome",
        "Container with most water",
        "Trapping rain water",
        "Merge two sorted arrays",
        "Intersection of sorted arrays",
        "Union of sorted arrays",
        "Sort Colors problem",
        "Three-way partitioning",
        "Dutch National Flag algorithm",
        "Is Subsequence problem",
        "Find pair with given difference",
        "Find triplets with given sum"
    ]
},

{
    priority: 1,
    title: "Sliding Window",
    description: "Learn fixed-size and variable-size window techniques.",
    concepts: [
        "Introduction to sliding window",
        "Fixed-size sliding window",
        "Variable-size sliding window",
        "Maximum sum of K consecutive elements",
        "Minimum sum of K consecutive elements",
        "First negative number in every window",
        "Maximum element in every window",
        "Sliding window maximum",
        "Sliding window minimum",
        "Maximum average subarray",
        "Longest substring without repeating characters",
        "Longest substring with K distinct characters",
        "Longest repeating character replacement",
        "Minimum window substring",
        "Permutation in string",
        "Find all anagrams in a string",
        "Smallest subarray with sum at least K",
        "Minimum size subarray sum",
        "Count subarrays with at most K distinct elements",
        "Count subarrays with exactly K distinct elements",
        "Count subarrays with product less than K",
        "Subarrays with K different integers",
        "Nice subarrays",
        "Sliding window with HashMap",
        "Sliding window with HashSet",
        "Sliding window with Deque",
        "Two pointers vs sliding window"
    ]
},

{
    priority: 1,
    title: "Recursion and Backtracking",
    description: "Understand recursive problem-solving and explore possible solutions.",
    concepts: [
        "Introduction to recursion",
        "Base condition",
        "Recursive call",
        "Call stack",
        "Recursion tree",
        "Stack overflow",
        "Direct recursion",
        "Indirect recursion",
        "Tail recursion",
        "Head recursion",
        "Print numbers using recursion",
        "Print numbers in reverse",
        "Sum of first N numbers",
        "Factorial using recursion",
        "Fibonacci using recursion",
        "Power calculation",
        "Reverse a string using recursion",
        "Palindrome using recursion",
        "Sum of array elements",
        "Find maximum using recursion",
        "Binary search using recursion",
        "Recursion on subsequences",
        "Generate all subsets",
        "Generate all subsequences",
        "Subsequence with given sum",
        "Count subsequences with given sum",
        "Combination Sum",
        "Combination Sum II",
        "Subsets II",
        "Permutations",
        "Permutations with duplicates",
        "N-Queens problem",
        "Sudoku solver",
        "Rat in a Maze",
        "Word Search",
        "Generate parentheses",
        "Palindrome partitioning",
        "Letter combinations of phone number",
        "Backtracking",
        "Choose-explore-unchoose technique",
        "Pruning",
        "Constraint checking",
        "Recursion vs backtracking",
        "Recursion time and space complexity"
    ]
},

{
    priority: 1,
    title: "Linked Lists",
    description: "Learn pointer-based data structures and linked list interview problems.",
    concepts: [
        "Introduction to linked lists",
        "Node structure",
        "Singly linked list",
        "Doubly linked list",
        "Circular linked list",
        "Create a linked list",
        "Traversal",
        "Insertion at beginning",
        "Insertion at end",
        "Insertion at a position",
        "Deletion at beginning",
        "Deletion at end",
        "Deletion at a position",
        "Search an element",
        "Find length",
        "Reverse a linked list",
        "Reverse using recursion",
        "Find middle of linked list",
        "Find Nth node from end",
        "Remove Nth node from end",
        "Detect a cycle",
        "Floyd's cycle detection algorithm",
        "Find starting point of cycle",
        "Remove a cycle",
        "Find intersection of two linked lists",
        "Merge two sorted linked lists",
        "Sort a linked list",
        "Remove duplicates",
        "Add two numbers represented by linked lists",
        "Check palindrome linked list",
        "Rotate linked list",
        "Reverse nodes in K groups",
        "Odd-even linked list",
        "Segregate even and odd nodes",
        "Flatten a linked list",
        "Clone linked list with random pointer",
        "Copy list with random pointer",
        "Delete node without head pointer",
        "LRU Cache introduction"
    ]
},

{
    priority: 1,
    title: "Stack",
    description: "Master LIFO data structures and monotonic stack problems.",
    concepts: [
        "Introduction to stack",
        "LIFO principle",
        "Stack operations",
        "Push operation",
        "Pop operation",
        "Peek operation",
        "isEmpty operation",
        "Stack implementation using array",
        "Stack implementation using linked list",
        "Stack using Java Stack class",
        "Stack using ArrayDeque",
        "Valid parentheses",
        "Balanced brackets",
        "Next greater element",
        "Next smaller element",
        "Previous greater element",
        "Previous smaller element",
        "Next greater element circular array",
        "Stock span problem",
        "Daily temperatures",
        "Largest rectangle in histogram",
        "Maximal rectangle in binary matrix",
        "Min stack",
        "Implement two stacks in one array",
        "Infix expression",
        "Prefix expression",
        "Postfix expression",
        "Infix to postfix conversion",
        "Infix to prefix conversion",
        "Postfix evaluation",
        "Prefix evaluation",
        "Reverse a stack",
        "Sort a stack",
        "Celebrity problem",
        "Monotonic stack",
        "Remove K digits"
    ]
},

{
    priority: 1,
    title: "Queue and Deque",
    description: "Understand FIFO structures, circular queues and deque problems.",
    concepts: [
        "Introduction to queue",
        "FIFO principle",
        "Queue operations",
        "Enqueue",
        "Dequeue",
        "Front and rear",
        "Queue implementation using array",
        "Queue implementation using linked list",
        "Queue using Java Queue interface",
        "Queue using ArrayDeque",
        "Circular queue",
        "Deque introduction",
        "Double-ended queue operations",
        "Input-restricted deque",
        "Output-restricted deque",
        "Queue using two stacks",
        "Stack using two queues",
        "Implement circular deque",
        "First negative number in every K window",
        "Sliding window maximum using deque",
        "Generate binary numbers using queue",
        "Reverse first K elements of queue",
        "Rotten oranges introduction",
        "PriorityQueue in Java",
        "Min priority queue",
        "Max priority queue",
        "Custom PriorityQueue Comparator",
        "Kth largest element using heap",
        "First non-repeating character in stream"
    ]
},

{
    priority: 1,
    title: "Trees and Binary Search Trees",
    description: "Learn tree traversal, binary trees and BST interview problems.",
    concepts: [
        "Introduction to trees",
        "Tree terminology",
        "Root, parent and child",
        "Leaf node",
        "Height and depth",
        "Binary tree",
        "Full binary tree",
        "Complete binary tree",
        "Perfect binary tree",
        "Balanced binary tree",
        "Binary Search Tree",
        "Tree node implementation in Java",
        "Recursive tree traversal",
        "Preorder traversal",
        "Inorder traversal",
        "Postorder traversal",
        "Level order traversal",
        "Iterative preorder traversal",
        "Iterative inorder traversal",
        "Iterative postorder traversal",
        "Height of binary tree",
        "Maximum depth",
        "Minimum depth",
        "Count total nodes",
        "Count leaf nodes",
        "Sum of all nodes",
        "Diameter of binary tree",
        "Balanced binary tree check",
        "Identical trees",
        "Symmetric tree",
        "Invert binary tree",
        "Same tree problem",
        "Left view of binary tree",
        "Right view of binary tree",
        "Top view of binary tree",
        "Bottom view of binary tree",
        "Boundary traversal",
        "Vertical order traversal",
        "Zigzag traversal",
        "Lowest Common Ancestor",
        "Maximum path sum",
        "Path sum problems",
        "Root-to-leaf paths",
        "Construct tree from traversals",
        "Serialize and deserialize tree",
        "BST search",
        "BST insertion",
        "BST deletion",
        "Validate BST",
        "Minimum value in BST",
        "Maximum value in BST",
        "Kth smallest in BST",
        "Kth largest in BST",
        "Predecessor and successor",
        "Lowest Common Ancestor in BST",
        "Floor and ceil in BST",
        "Recover BST",
        "Convert sorted array to BST"
    ]
},

/* ================= PRIORITY 2 ================= */

{
    priority: 2,
    title: "Heap and PriorityQueue",
    description: "Solve top-K, scheduling and efficient minimum/maximum problems.",
    concepts: [
        "Introduction to heap",
        "Min heap",
        "Max heap",
        "Complete binary tree property",
        "Heapify",
        "Build heap",
        "Insertion in heap",
        "Deletion from heap",
        "Heap sort",
        "PriorityQueue in Java",
        "Custom comparator in PriorityQueue",
        "Kth largest element",
        "Kth smallest element",
        "Top K frequent elements",
        "K closest points to origin",
        "K closest numbers",
        "Sort a nearly sorted array",
        "Merge K sorted arrays",
        "Merge K sorted linked lists",
        "Find median from data stream",
        "Running median",
        "Minimum cost to connect ropes",
        "Smallest range covering K lists",
        "Find K pairs with smallest sums",
        "Reorganize string",
        "Task scheduler",
        "Frequency-based heap problems",
        "Heap with custom objects",
        "Two heaps technique",
        "Lazy deletion in heaps"
    ]
},

{
    priority: 2,
    title: "Graphs",
    description: "Understand graph representations, traversal and common graph algorithms.",
    concepts: [
        "Introduction to graphs",
        "Vertices and edges",
        "Directed graph",
        "Undirected graph",
        "Weighted graph",
        "Unweighted graph",
        "Connected graph",
        "Disconnected graph",
        "Cyclic graph",
        "Acyclic graph",
        "Degree of a vertex",
        "Indegree and outdegree",
        "Path and cycle",
        "Graph representation",
        "Adjacency matrix",
        "Adjacency list",
        "Edge list",
        "Graph implementation in Java",
        "Breadth First Search",
        "BFS traversal",
        "Depth First Search",
        "DFS recursive implementation",
        "DFS iterative implementation",
        "Connected components",
        "Number of islands",
        "Flood fill algorithm",
        "Rotten oranges",
        "Cycle detection in undirected graph",
        "Cycle detection in directed graph",
        "Bipartite graph",
        "Detect path between vertices",
        "Topological sorting",
        "Kahn's algorithm",
        "Topological sort using DFS",
        "Shortest path in unweighted graph",
        "Shortest path in DAG",
        "Dijkstra's algorithm",
        "Bellman-Ford algorithm",
        "Floyd-Warshall algorithm",
        "Minimum Spanning Tree",
        "Prim's algorithm",
        "Kruskal's algorithm",
        "Disjoint Set Union",
        "Union Find",
        "Path compression",
        "Union by rank",
        "Union by size",
        "Multi-source BFS",
        "Grid-based graph problems",
        "Word ladder problem",
        "Course Schedule",
        "Alien Dictionary",
        "Network delay time"
    ]
},

{
    priority: 2,
    title: "Greedy Algorithms",
    description: "Make locally optimal choices to solve optimization problems.",
    concepts: [
        "Introduction to greedy algorithms",
        "Greedy choice property",
        "Optimal substructure",
        "Greedy vs dynamic programming",
        "Activity selection problem",
        "N meetings in one room",
        "Fractional knapsack",
        "Job sequencing with deadlines",
        "Minimum number of platforms",
        "Assign cookies",
        "Lemonade change",
        "Jump game",
        "Jump game II",
        "Gas station problem",
        "Candy distribution",
        "Non-overlapping intervals",
        "Erase overlapping intervals",
        "Minimum arrows to burst balloons",
        "Meeting rooms",
        "Maximum length chain of pairs",
        "Partition labels",
        "Valid parenthesis string",
        "Queue reconstruction by height",
        "Minimum coins introduction",
        "Huffman coding",
        "Minimum cost to connect ropes",
        "Buy and sell stock greedy approach",
        "Greedy scheduling problems",
        "Greedy proof and correctness"
    ]
},

{
    priority: 2,
    title: "Dynamic Programming - Core Patterns",
    description: "Learn memoization, tabulation and common DP interview patterns.",
    concepts: [
        "Introduction to dynamic programming",
        "Overlapping subproblems",
        "Optimal substructure",
        "Memoization",
        "Tabulation",
        "Memoization vs tabulation",
        "Space optimization",
        "Identify a DP problem",
        "Fibonacci using DP",
        "Climbing stairs",
        "Minimum cost climbing stairs",
        "Frog jump",
        "Frog jump with K distances",
        "Maximum sum of non-adjacent elements",
        "House robber",
        "House robber II",
        "Ninja training",
        "Grid unique paths",
        "Unique paths with obstacles",
        "Minimum path sum",
        "Triangle minimum path sum",
        "Maximum falling path sum",
        "Cherry pickup introduction",
        "Subset sum problem",
        "Count subsets with given sum",
        "Partition equal subset sum",
        "Minimum subset sum difference",
        "Target sum",
        "0/1 knapsack",
        "Unbounded knapsack",
        "Coin change",
        "Coin change II",
        "Rod cutting",
        "Longest common subsequence",
        "Longest common substring",
        "Longest increasing subsequence",
        "Print longest increasing subsequence",
        "Longest bitonic subsequence",
        "Longest palindromic subsequence",
        "Minimum insertions to make palindrome",
        "Edit distance",
        "Distinct subsequences",
        "Wildcard matching",
        "Best time to buy and sell stock",
        "Stock with transaction fee",
        "Stock with cooldown",
        "Stock with transaction limit",
        "DP on trees introduction",
        "DP on grids",
        "DP on strings",
        "DP on subsequences",
        "DP on intervals introduction",
        "State transition design",
        "DP with space optimization"
    ]
},

{
    priority: 2,
    title: "Trie",
    description: "Learn prefix trees for efficient string and word searching.",
    concepts: [
        "Introduction to Trie",
        "Trie node structure",
        "Trie implementation in Java",
        "Insert a word",
        "Search a word",
        "Check prefix",
        "StartsWith operation",
        "Delete a word",
        "Count words with a prefix",
        "Count occurrences of a word",
        "Longest common prefix",
        "Distinct substrings",
        "Word dictionary with wildcard",
        "Word search using Trie",
        "Auto-complete suggestions",
        "Binary Trie",
        "Maximum XOR of two numbers",
        "Maximum XOR with an element from array",
        "Trie with frequency",
        "Trie time and space complexity"
    ]
},

{
    priority: 2,
    title: "Bit Manipulation",
    description: "Use binary operations to solve efficient mathematical and array problems.",
    concepts: [
        "Introduction to binary numbers",
        "Decimal to binary conversion",
        "Binary to decimal conversion",
        "Binary representation",
        "Bitwise AND",
        "Bitwise OR",
        "Bitwise XOR",
        "Bitwise NOT",
        "Left shift",
        "Right shift",
        "Unsigned right shift",
        "Two's complement",
        "Check if a number is odd or even",
        "Check if Kth bit is set",
        "Set Kth bit",
        "Clear Kth bit",
        "Toggle Kth bit",
        "Remove rightmost set bit",
        "Find rightmost set bit",
        "Count set bits",
        "Brian Kernighan's algorithm",
        "Power of two",
        "Power of four",
        "XOR properties",
        "XOR from 1 to N",
        "Find single number",
        "Find two non-repeating numbers",
        "Find missing number using XOR",
        "Swap numbers using XOR",
        "Generate subsets using bitmasking",
        "Bitmask representation",
        "Bitmask DP introduction",
        "Check if number is power of two",
        "Hamming distance",
        "Reverse bits",
        "Count bits from 0 to N",
        "Bitwise tricks and shortcuts"
    ]
},

{
    priority: 2,
    title: "Mathematics for DSA",
    description: "Learn mathematical foundations commonly used in coding interviews.",
    concepts: [
        "Basic arithmetic",
        "Number properties",
        "Even and odd numbers",
        "Prime numbers",
        "Check prime number",
        "Optimized prime checking",
        "Sieve of Eratosthenes",
        "Segmented sieve introduction",
        "Prime factorization",
        "Smallest prime factor",
        "Greatest Common Divisor",
        "Euclidean algorithm",
        "Least Common Multiple",
        "GCD and LCM relationship",
        "Modular arithmetic",
        "Modulo properties",
        "Modular addition",
        "Modular subtraction",
        "Modular multiplication",
        "Modular inverse",
        "Binary exponentiation",
        "Fast power",
        "Fast power modulo",
        "Factorial",
        "Trailing zeroes in factorial",
        "Count digits",
        "Reverse a number",
        "Palindrome number",
        "Armstrong number",
        "Perfect number",
        "Fibonacci numbers",
        "Number of divisors",
        "Sum of divisors",
        "Pascal's triangle",
        "Permutations",
        "Combinations",
        "nCr calculation",
        "Combinatorics basics",
        "Pigeonhole principle",
        "Basic probability",
        "Coordinate geometry basics",
        "Mathematical problem-solving tricks"
    ]
},

/* ================= PRIORITY 3 ================= */

{
    priority: 3,
    title: "Advanced Data Structures and Algorithms",
    description: "Study advanced structures for challenging coding interviews.",
    concepts: [
        "Advanced data structure overview",
        "Segment tree introduction",
        "Segment tree construction",
        "Segment tree range queries",
        "Segment tree point updates",
        "Segment tree range updates",
        "Lazy propagation",
        "Fenwick tree",
        "Binary Indexed Tree",
        "Fenwick tree updates",
        "Fenwick tree prefix queries",
        "Fenwick tree range queries",
        "Sparse table",
        "Range minimum query",
        "Range maximum query",
        "Disjoint Set Union advanced",
        "Union by rank",
        "Union by size",
        "Path compression",
        "DSU with rollback introduction",
        "Square root decomposition",
        "Mo's algorithm introduction",
        "Offline queries",
        "Monotonic queue",
        "Monotonic deque",
        "Order statistic tree introduction",
        "Balanced search trees introduction",
        "AVL tree",
        "Red-Black tree",
        "Treap introduction",
        "B-Tree introduction",
        "B+ Tree introduction",
        "Skip list introduction",
        "Advanced range query techniques",
        "Persistent data structures introduction",
        "Heavy Light Decomposition introduction",
        "Centroid decomposition introduction"
    ]
},

{
    priority: 3,
    title: "Advanced String Algorithms",
    description: "Learn advanced pattern matching and string-processing algorithms.",
    concepts: [
        "String matching overview",
        "Naive pattern matching",
        "Knuth-Morris-Pratt algorithm",
        "LPS array construction",
        "Prefix function",
        "KMP pattern searching",
        "Z algorithm",
        "Z array construction",
        "Rabin-Karp algorithm",
        "Rolling hash",
        "Polynomial hashing",
        "Double hashing",
        "String hash collisions",
        "Manacher's algorithm",
        "Odd length palindromes",
        "Even length palindromes",
        "Longest palindromic substring",
        "Longest common prefix",
        "Longest common substring",
        "Longest repeating substring",
        "Suffix array introduction",
        "Suffix array construction",
        "LCP array",
        "Suffix tree introduction",
        "Aho-Corasick algorithm",
        "Multiple pattern matching",
        "Trie-based string matching",
        "Lexicographical ordering",
        "String compression",
        "Advanced palindrome problems"
    ]
},

{
    priority: 3,
    title: "Advanced Graph Algorithms",
    description: "Prepare for advanced graph and competitive programming problems.",
    concepts: [
        "Advanced graph representation",
        "Strongly connected components",
        "Kosaraju's algorithm",
        "Tarjan's algorithm for SCC",
        "Condensation graph",
        "Bridges in graph",
        "Articulation points",
        "Biconnected components",
        "Dijkstra with PriorityQueue",
        "Bellman-Ford negative cycle detection",
        "Floyd-Warshall path reconstruction",
        "0-1 BFS",
        "Multi-source shortest path",
        "Shortest path in DAG",
        "Advanced topological sorting",
        "Kahn's algorithm with cycle detection",
        "DFS-based topological sorting",
        "Minimum spanning tree advanced",
        "Prim's algorithm implementation",
        "Kruskal's algorithm implementation",
        "DSU for MST",
        "Network flow introduction",
        "Ford-Fulkerson algorithm",
        "Edmonds-Karp algorithm",
        "Maximum bipartite matching",
        "Hopcroft-Karp introduction",
        "Eulerian path",
        "Eulerian circuit",
        "Hamiltonian path introduction",
        "Lowest Common Ancestor in trees",
        "Binary lifting",
        "Tree diameter",
        "Centroid decomposition",
        "Heavy Light Decomposition",
        "Graph coloring",
        "Advanced cycle detection",
        "Shortest path variations"
    ]
},

{
    priority: 3,
    title: "Advanced Dynamic Programming",
    description: "Explore advanced DP patterns for difficult interview and competitive problems.",
    concepts: [
        "Advanced DP problem identification",
        "DP on trees",
        "DP on graphs",
        "DP on DAG",
        "DP on intervals",
        "Interval DP",
        "Matrix chain multiplication",
        "Burst balloons",
        "Palindrome partitioning DP",
        "DP on partitions",
        "Digit DP",
        "Bitmask DP",
        "DP with bitmask states",
        "State compression DP",
        "DP with multiple state variables",
        "DP on subsets",
        "DP on permutations",
        "DP with probability",
        "DP with expected values",
        "DP with game theory",
        "Minimax DP introduction",
        "DP on strings advanced",
        "DP on subsequences advanced",
        "Longest bitonic subsequence",
        "Maximum sum increasing subsequence",
        "Stock DP with transaction limits",
        "Stock DP with cooldown",
        "Stock DP with transaction fees",
        "Divide and conquer optimization",
        "Convex Hull Trick",
        "Monotonic queue optimization",
        "Knuth optimization introduction",
        "Space optimization advanced",
        "Rolling array technique",
        "Reconstructing DP solutions",
        "DP state transition optimization",
        "DP time complexity optimization"
    ]
}

];


/* ============================================================
   2. DOM ELEMENTS
============================================================ */

const totalConceptsElement = document.getElementById("totalConcepts");
const completedConceptsElement = document.getElementById("completedConcepts");
const remainingConceptsElement = document.getElementById("remainingConcepts");

const overallProgressElement = document.getElementById("overallProgress");
const priorityProgressElement = document.getElementById("priorityProgress");

const topicContainer = document.getElementById("topicContainer");
const noResults = document.getElementById("noResults");

const searchInput = document.getElementById("searchInput");
const priorityFilter = document.getElementById("priorityFilter");
const statusFilter = document.getElementById("statusFilter");

const currentYearElement = document.getElementById("currentYear");


/* ============================================================
   3. LOCAL STORAGE
============================================================ */

const STORAGE_KEY = "ashok_dsa_mastery_progress";

let completed = loadProgress();

function loadProgress() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (!savedData) {
            return new Set();
        }

        const parsedData = JSON.parse(savedData);

        if (!Array.isArray(parsedData)) {
            return new Set();
        }

        return new Set(parsedData);

    } catch (error) {
        console.error("Unable to load progress:", error);
        return new Set();
    }
}

function saveProgress() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify([...completed])
        );

    } catch (error) {
        console.error("Unable to save progress:", error);
    }
}


/* ============================================================
   4. CONCEPT IDENTIFICATION
============================================================ */

function conceptId(topicIndex, conceptIndex) {
    return `${topicIndex}-${conceptIndex}`;
}

function isConceptCompleted(topicIndex, conceptIndex) {
    return completed.has(
        conceptId(topicIndex, conceptIndex)
    );
}


/* ============================================================
   5. TOTAL CONCEPT COUNTER
============================================================ */

function getTotalConceptCount() {

    return syllabus.reduce((total, topic) => {
        return total + topic.concepts.length;
    }, 0);

}

function getCompletedCount() {

    return completed.size;

}

function getRemainingCount() {

    return Math.max(
        0,
        getTotalConceptCount() - getCompletedCount()
    );

}


/* ============================================================
   6. OVERALL DASHBOARD UPDATE
============================================================ */

function updateDashboard() {

    const total = getTotalConceptCount();
    const done = getCompletedCount();
    const remaining = getRemainingCount();

    const percentage = total === 0
        ? 0
        : Math.round((done / total) * 100);

    if (totalConceptsElement) {
        totalConceptsElement.textContent = total;
    }

    if (completedConceptsElement) {
        completedConceptsElement.textContent = done;
    }

    if (remainingConceptsElement) {
        remainingConceptsElement.textContent = remaining;
    }

    if (overallProgressElement) {

        overallProgressElement.style.width =
            `${percentage}%`;

        overallProgressElement.setAttribute(
            "aria-valuenow",
            percentage
        );
    }

    const percentageElement =
        document.getElementById("overallPercentage");

    if (percentageElement) {
        percentageElement.textContent = `${percentage}%`;
    }

    updatePriorityProgress();

}


/* ============================================================
   7. PRIORITY-WISE PROGRESS
============================================================ */

function updatePriorityProgress() {

    if (!priorityProgressElement) {
        return;
    }

    priorityProgressElement.innerHTML = "";

    [1, 2, 3].forEach(priority => {

        const priorityTopics = syllabus
            .map((topic, index) => ({
                ...topic,
                originalIndex: index
            }))
            .filter(topic => topic.priority === priority);

        let total = 0;
        let done = 0;

        priorityTopics.forEach(topic => {

            total += topic.concepts.length;

            topic.concepts.forEach((concept, index) => {

                if (
                    isConceptCompleted(
                        topic.originalIndex,
                        index
                    )
                ) {
                    done++;
                }

            });

        });

        const percentage = total === 0
            ? 0
            : Math.round((done / total) * 100);

        const priorityCard = document.createElement("div");

        priorityCard.className = "priority-progress-card";

        priorityCard.innerHTML = `
            <div class="priority-progress-heading">
                <strong>Priority ${priority}</strong>
                <span>${done} / ${total} concepts</span>
            </div>

            <div class="progress-track">
                <div
                    class="progress-fill priority-${priority}-fill"
                    style="width: ${percentage}%"
                ></div>
            </div>

            <small>${percentage}% completed</small>
        `;

        priorityProgressElement.appendChild(priorityCard);

    });

}


/* ============================================================
   8. CREATE TOPIC CARD
============================================================ */

function createTopicCard(topic, topicIndex) {

    const card = document.createElement("article");

    card.className = "topic-card";

    const completedInTopic = topic.concepts.filter(
        (_, conceptIndex) =>
            isConceptCompleted(topicIndex, conceptIndex)
    ).length;

    const totalInTopic = topic.concepts.length;

    const topicPercentage = totalInTopic === 0
        ? 0
        : Math.round(
            (completedInTopic / totalInTopic) * 100
        );

    const priorityLabel = `Priority ${topic.priority}`;

    card.innerHTML = `
        <div class="topic-card-header">

            <div class="topic-heading">
                <span class="priority-label priority-${topic.priority}">
                    ${priorityLabel}
                </span>

                <h3>${escapeHTML(topic.title)}</h3>

                <p>${escapeHTML(topic.description)}</p>
            </div>

            <div class="topic-count">
                ${completedInTopic}/${totalInTopic}
            </div>

        </div>

        <div class="topic-progress-track">
            <div
                class="topic-progress-fill"
                style="width: ${topicPercentage}%"
            ></div>
        </div>

        <div class="topic-progress-text">
            ${topicPercentage}% completed
        </div>

        <details class="topic-details">

            <summary>
                View all ${totalInTopic} concepts
            </summary>

            <div class="concept-list"></div>

        </details>
    `;

    const conceptList = card.querySelector(".concept-list");

    topic.concepts.forEach((concept, conceptIndex) => {

        const id = conceptId(topicIndex, conceptIndex);

        const isDone = completed.has(id);

        const conceptItem = document.createElement("label");

        conceptItem.className = "concept-item";

        if (isDone) {
            conceptItem.classList.add("completed");
        }

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = isDone;
        checkbox.dataset.topicIndex = topicIndex;
        checkbox.dataset.conceptIndex = conceptIndex;

        const conceptText = document.createElement("span");

        conceptText.textContent = concept;

        checkbox.addEventListener("change", () => {

            toggleConcept(
                topicIndex,
                conceptIndex,
                checkbox.checked
            );

        });

        conceptItem.appendChild(checkbox);
        conceptItem.appendChild(conceptText);

        conceptList.appendChild(conceptItem);

    });

    return card;

}


/* ============================================================
   9. HTML TEXT SAFETY
============================================================ */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}


/* ============================================================
   10. TOGGLE CONCEPT COMPLETION
============================================================ */

function toggleConcept(topicIndex, conceptIndex, checked) {

    const id = conceptId(topicIndex, conceptIndex);

    if (checked) {

        completed.add(id);

    } else {

        completed.delete(id);

    }

    saveProgress();

    updateDashboard();

    renderTopics();

}


/* ============================================================
   11. SEARCH AND FILTER
============================================================ */

let activePriority = "all";

function getSearchValue() {

    return searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

}

function getPriorityValue() {

    if (priorityFilter && priorityFilter.value) {
        return priorityFilter.value;
    }

    return "all";

}

function getStatusValue() {

    if (statusFilter && statusFilter.value) {
        return statusFilter.value;
    }

    return "all";

}


/* ============================================================
   12. TOPIC FILTERING
============================================================ */

function filterTopics() {

    const searchTerm = getSearchValue();

    const selectedPriority = getPriorityValue();

    const selectedStatus = getStatusValue();

    return syllabus
        .map((topic, index) => ({
            ...topic,
            originalIndex: index
        }))
        .filter(topic => {

            /* Priority tab filter */

            if (
                activePriority !== "all" &&
                String(topic.priority) !== String(activePriority)
            ) {
                return false;
            }

            /* Priority dropdown filter */

            if (
                selectedPriority !== "all" &&
                String(topic.priority) !== String(selectedPriority)
            ) {
                return false;
            }

            /* Search filter */

            const matchingConcepts = topic.concepts.filter(
                concept =>
                    concept.toLowerCase().includes(searchTerm)
            );

            const topicMatches =
                topic.title.toLowerCase().includes(searchTerm);

            const descriptionMatches =
                topic.description.toLowerCase().includes(searchTerm);

            const hasSearchMatch =
                !searchTerm ||
                topicMatches ||
                descriptionMatches ||
                matchingConcepts.length > 0;

            if (!hasSearchMatch) {
                return false;
            }

            /* Completion status filter */

            if (selectedStatus === "completed") {

                const allCompleted = topic.concepts.every(
                    (_, conceptIndex) =>
                        isConceptCompleted(
                            topic.originalIndex,
                            conceptIndex
                        )
                );

                if (!allCompleted) {
                    return false;
                }

            }

            if (selectedStatus === "incomplete") {

                const hasIncomplete = topic.concepts.some(
                    (_, conceptIndex) =>
                        !isConceptCompleted(
                            topic.originalIndex,
                            conceptIndex
                        )
                );

                if (!hasIncomplete) {
                    return false;
                }

            }

            return true;

        });

}


/* ============================================================
   13. RENDER TOPICS
============================================================ */


function renderTopics() {

    if (!topicContainer) {
        return;
    }

    // Remember which topic lists are currently expanded
    const previouslyOpenTopics = new Set(
        [...topicContainer.querySelectorAll(".topic-card")]
            .filter(card =>
                card.querySelector(".topic-details")?.open
            )
            .map(card =>
                card.querySelector(".topic-heading")?.textContent.trim()
            )
    );

    // Clear old topic cards
    topicContainer.innerHTML = "";

    const filteredTopics = filterTopics();

    if (filteredTopics.length === 0) {

        if (noResults) {
            noResults.style.display = "block";
        }

        return;
    }

    if (noResults) {
        noResults.style.display = "none";
    }

    // Render topic cards
    filteredTopics.forEach(topic => {

        const card = createTopicCard(
            topic,
            topic.originalIndex
        );

        topicContainer.appendChild(card);

    });

    // Restore previously expanded topic lists
    topicContainer.querySelectorAll(".topic-card").forEach(card => {

        const title = card.querySelector(".topic-heading")?.textContent.trim();

        if (previouslyOpenTopics.has(title)) {

            const details = card.querySelector(".topic-details");

            if (details) {
                details.open = true;
            }

        }

    });

}



/* ============================================================
   14. PRIORITY TAB BUTTONS
============================================================ */

/* =====================================
   PRIORITY TAB BUTTONS
===================================== */

const priorityTabs = document.querySelectorAll(".priority-tabs button");

function initializePriorityTabs() {

    if (priorityTabs.length === 0) {
        return;
    }

    priorityTabs.forEach(button => {

        button.addEventListener("click", () => {

            activePriority = button.dataset.priority;

            priorityTabs.forEach(tab => {
                tab.classList.remove("active");
            });

            button.classList.add("active");

            priorityFilter.value = activePriority;

            renderTopics();

        });

    });

}

initializePriorityTabs();


/* ============================================================
   16. FILTER DROPDOWNS
============================================================ */

function initializeFilters() {

    if (priorityFilter) {

        priorityFilter.addEventListener("change", () => {

            renderTopics();

        });

    }

    if (statusFilter) {

        statusFilter.addEventListener("change", () => {

            renderTopics();

        });

    }

}


/* ============================================================
   17. RESET PROGRESS
============================================================ */

function resetProgress() {

    const confirmation = confirm(
        "Are you sure you want to reset all your DSA progress?"
    );

    if (!confirmation) {
        return;
    }

    completed.clear();

    saveProgress();

    updateDashboard();

    renderTopics();

    alert("Your DSA progress has been reset.");

}


/* ============================================================
   18. RESET BUTTON
============================================================ */

function initializeResetButton() {

    const resetButton = document.getElementById("resetProgress");

    if (!resetButton) {
        return;
    }

    resetButton.addEventListener("click", resetProgress);

}


/* ============================================================
   19. CURRENT YEAR
============================================================ */

function updateCurrentYear() {

    if (currentYearElement) {

        currentYearElement.textContent =
            new Date().getFullYear();

    }

}


/* ============================================================
   20. INITIALIZE WEBSITE
============================================================ */

function initializeWebsite() {

    updateDashboard();

    renderTopics();

    initializePriorityTabs();

    initializeSearch();

    initializeFilters();

    initializeResetButton();

    updateCurrentYear();

}


/* ============================================================
   21. START WEBSITE
============================================================ */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWebsite
    );

} else {

    initializeWebsite();

}


/* ============================================================
   END OF ASHOK I GADAD - DSA MASTERY HUB
============================================================ */
