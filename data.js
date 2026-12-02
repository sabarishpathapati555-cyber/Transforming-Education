/**
 * CampusSphere / LPU Hub - Core Dataset
 * Provides rich mock data for Placements, Peer Learning, Startups, Library (Multilingual), Projects, and Idea Incubator.
 */

window.APP_DATA = {
  // 1. PLACEMENT PREPARATION DATA
  placement: {
    stats: {
      totalQuestions: 1420,
      activeTracks: 12,
      averagePackage: "₹14.5 LPA",
      highestPackage: "₹64 LPA",
      placementRate: "94.8%"
    },
    companies: [
      {
        id: "google",
        name: "Google",
        logo: "🌐",
        tier: "Dream Tier",
        package: "₹38 - 64 LPA",
        hiringRounds: ["Online Coding Challenge (2 Hard)", "Technical Round 1 (DSA & Graphs)", "Technical Round 2 (System Design/DP)", "Googliness & Behavioral"],
        focusTopics: ["Dynamic Programming", "Graph Theory", "Tree Traversal", "System Design"],
        description: "Focus heavily on time & space complexity, edge-case analysis, and clean modular code."
      },
      {
        id: "amazon",
        name: "Amazon",
        logo: "📦",
        tier: "Dream Tier",
        package: "₹28 - 45 LPA",
        hiringRounds: ["Online Assessment (Code + Work Style)", "Technical 1 (Trees & HashMaps)", "Technical 2 (Greedy & Backtracking)", "Bar Raiser + 16 Leadership Principles"],
        focusTopics: ["Amazon 16 Leadership Principles", "Trie & Binary Search", "Sliding Window", "LRU Cache"],
        description: "Emphasize Leadership Principles using the STAR method for every technical and behavioral answer."
      },
      {
        id: "microsoft",
        name: "Microsoft",
        logo: "🪟",
        tier: "Dream Tier",
        package: "₹32 - 50 LPA",
        hiringRounds: ["Codility Test (3 Problems)", "Round 1 (DSA & Memory)", "Round 2 (OOP & Low Level Design)", "AA Round (Director / Behavioral)"],
        focusTopics: ["Linked Lists & Bit Manipulation", "Low Level Design (LLD)", "Operating Systems & Concurrency", "Recursion"],
        description: "Test modular OOP design, unit testing mindset, and clean variable naming."
      },
      {
        id: "tcs",
        name: "TCS (Digital / Prime / Ninja)",
        logo: "💼",
        tier: "Mass & Prime",
        package: "₹3.6 - 9.2 LPA",
        hiringRounds: ["TCS NQT (Aptitude + Reasoning + Coding)", "Technical Interview", "Managerial & HR Round"],
        focusTopics: ["Number Systems & Series", "Data Interpretation", "Array Manipulations", "Core Java / Python / C++"],
        description: "High emphasis on numerical speed, aptitude accuracy, and solid fundamentals of DBMS & OS."
      },
      {
        id: "infosys",
        name: "Infosys (Specialist / DSE)",
        logo: "🔷",
        tier: "Mass & Prime",
        package: "₹3.6 - 9.5 LPA",
        hiringRounds: ["InfyTQ / HackWithInfy", "Technical Coding Interview", "HR Round"],
        focusTopics: ["OOP Principles", "Greedy Algorithms", "SQL Queries & Normalization", "Aptitude Tests"],
        description: "HackWithInfy winners get direct Specialist Programmer offers of ₹9.5 LPA."
      }
,
      {
        id: "goldman-sachs",
        name: "Goldman Sachs",
        logo: "🏛️",
        tier: "Dream Tier",
        package: "₹24 - 42 LPA",
        hiringRounds: ["HackerRank Aptitude + 2 Coding", "Technical 1 (DSA & Math)", "Technical 2 (Systems & Concurrency)", "Partner Round"],
        focusTopics: ["Dynamic Programming", "Probability & Math Puzzles", "Stock Profit Algorithms", "Concurrency"],
        description: "High emphasis on algorithmic efficiency, math puzzles, and clean object-oriented design."
      },
      {
        id: "adobe",
        name: "Adobe",
        logo: "🔴",
        tier: "Dream Tier",
        package: "₹26 - 45 LPA",
        hiringRounds: ["Adobe Online Test (DSA & Math)", "Technical 1 (Data Structures)", "Technical 2 (C++ & Memory Management)", "Director Round"],
        focusTopics: ["Graph Algorithms", "Smart Pointers & Memory", "Tree Operations", "System Architecture"],
        description: "High weightage on C++ fundamentals, clean memory allocation, and graph representations."
      }
    ],
    quizQuestions: [
      {
        id: 1,
        category: "dsa",
        title: "Two Sum Problem",
        question: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. What is the optimal time complexity achievable?",
        options: ["O(N^2) using nested loops", "O(N log N) using sorting and two pointers", "O(N) time and O(N) space using a Hash Map", "O(1) time and O(1) space"],
        correctIndex: 2,
        explanation: "By utilizing a Hash Map to store elements and their indices while traversing the array once, we can check complement existence in O(1) time per item, achieving overall O(N) time complexity.",
        codeSnippet: `// Optimal C++ Solution
unordered_map<int, int> seen;
for(int i=0; i<nums.size(); i++) {
    int complement = target - nums[i];
    if(seen.count(complement)) return {seen[complement], i};
    seen[nums[i]] = i;
}`
      },
      {
        id: 2,
        category: "dsa",
        title: "Cycle Detection in Linked List",
        question: "Which algorithm detects a cycle in a singly linked list in O(N) time and O(1) auxiliary memory?",
        options: ["Breadth First Search with visited set", "Floyd's Tortoise and Hare Algorithm (Two Pointers)", "Dijkstra's Shortest Path", "Binary Search on nodes"],
        correctIndex: 1,
        explanation: "Floyd's cycle-finding algorithm uses a slow pointer (moves 1 step) and a fast pointer (moves 2 steps). If there is a cycle, they will meet inside the loop without any extra space.",
        codeSnippet: `ListNode *slow = head, *fast = head;
while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
    if (slow == fast) return true;
}
return false;`
      },
      {
        id: 3,
        category: "aptitude",
        title: "Work and Time Speed Calculation",
        question: "Pipe A can fill a tank in 6 hours, while Pipe B can empty it in 8 hours. If both pipes are opened simultaneously, how long will it take to fill the tank completely?",
        options: ["14 hours", "24 hours", "18 hours", "12 hours"],
        correctIndex: 1,
        explanation: "Rate of A = 1/6 tank/hr. Rate of B = -1/8 tank/hr. Combined Rate = 1/6 - 1/8 = (4 - 3)/24 = 1/24 tank/hr. Therefore, it will take 24 hours to fill the tank.",
        codeSnippet: null
      },
      {
        id: 4,
        category: "aptitude",
        title: "Probability Analysis",
        question: "Two dice are thrown simultaneously. What is the probability of getting a sum equal to 7 or 11?",
        options: ["1/6", "2/9", "7/36", "5/18"],
        correctIndex: 1,
        explanation: "Total outcomes = 6 * 6 = 36. Outcomes for sum 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) -> 6 ways. Outcomes for sum 11: (5,6), (6,5) -> 2 ways. Total favorable = 6 + 2 = 8. Probability = 8/36 = 2/9.",
        codeSnippet: null
      },
      {
        id: 5,
        category: "cs-core",
        title: "Database Indexing (B-Trees)",
        question: "Why do relational database systems like PostgreSQL and MySQL InnoDB use B+ Trees rather than Binary Search Trees for disk-based table indexes?",
        options: ["B+ Trees take less memory in RAM than BSTs", "B+ Trees minimize disk I/O operations by maintaining high branching factor and keeping all data pointers in leaf nodes with sequential links", "Binary Search Trees cannot support duplicate keys", "B+ Trees execute in O(1) time complexity always"],
        correctIndex: 1,
        explanation: "Disks read data in blocks/pages. B+ Trees have very high fanout (branching factor), reducing tree height to 3-4 levels for millions of records, and leaf nodes are linked sequentially for blazing fast range queries.",
        codeSnippet: null
      },
      {
        id: 6,
        category: "programming",
        title: "Python Memory Management & Closures",
        question: "What is the output of `[f() for f in [lambda i=i: i*2 for i in range(3)]]`?",
        options: ["[0, 2, 4]", "[4, 4, 4]", "[0, 1, 2]", "TypeError: lambda missing argument"],
        correctIndex: 0,
        explanation: "Using the default argument `lambda i=i: i*2` binds the value of `i` at function definition time (early binding), so the list contains functions returning 0, 2, and 4.",
        codeSnippet: `funcs = [lambda i=i: i*2 for i in range(3)]
print([f() for f in funcs]) # Output: [0, 2, 4]`
      },
      {
        id: 7,
        category: "programming",
        title: "JavaScript Event Loop & Microtasks",
        question: "What is the order of console logs in the following snippet?\nconsole.log('1'); setTimeout(() => console.log('2'), 0); Promise.resolve().then(() => console.log('3')); console.log('4');",
        options: ["1, 4, 3, 2", "1, 2, 3, 4", "1, 4, 2, 3", "1, 3, 4, 2"],
        correctIndex: 0,
        explanation: "Synchronous code runs first ('1', '4'). Next, the microtask queue (Promise callbacks) drains before the macrotask queue (setTimeout), so '3' logs before '2'.",
        codeSnippet: `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');`
      }
    ],


    // =========================================================================
    // COMPANY-SPECIFIC INTERVIEW QUESTION BANK
    // =========================================================================
    companyQuestions: {
      google: [
        {
          id: "goog-1",
          round: "Technical 1 (DSA & Graphs)",
          type: "Coding / DSA",
          title: "Course Schedule II (Topological Sort / Cycle in DAG)",
          difficulty: "Medium / Hard",
          frequency: "Asked in 94% of Google SDE Onsite Rounds",
          problem: "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai. Return the ordering of courses you should take to finish all courses. If it is impossible to finish all courses (cycle exists), return an empty array.",
          codeSnippet: `vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> adj(numCourses);
    vector<int> inDegree(numCourses, 0);
    for (const auto& p : prerequisites) {
        adj[p[1]].push_back(p[0]);
        inDegree[p[0]]++;
    }
    queue<int> q;
    for (int i = 0; i < numCourses; ++i) {
        if (inDegree[i] == 0) q.push(i);
    }
    vector<int> order;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--inDegree[v] == 0) q.push(v);
        }
    }
    return (order.size() == numCourses) ? order : vector<int>();
}`,
          timeComplexity: "O(V + E) where V = numCourses, E = prerequisites",
          spaceComplexity: "O(V + E) for adjacency list and in-degree tracking",
          explanation: "Kahn's algorithm using Breadth-First Search (BFS) repeatedly removes vertices with in-degree 0. If the final ordering contains fewer than numCourses elements, a directed cycle exists, making completion impossible.",
          recruiterProTip: "Google interviewers love probing whether your solution handles disconnected subgraphs and self-loops cleanly."
        },
        {
          id: "goog-2",
          round: "Technical 2 (Divide & Conquer / DP)",
          type: "Coding / DSA",
          title: "Median of Two Sorted Arrays",
          difficulty: "Hard",
          frequency: "Google Core Benchmark Problem",
          problem: "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be strictly O(log(min(m, n))).",
          codeSnippet: `double findMedianSortedArrays(vector<int>& A, vector<int>& B) {
    if (A.size() > B.size()) return findMedianSortedArrays(B, A);
    int m = A.size(), n = B.size();
    int low = 0, high = m;
    while (low <= high) {
        int partitionA = (low + high) / 2;
        int partitionB = (m + n + 1) / 2 - partitionA;
        int maxLeftA = (partitionA == 0) ? INT_MIN : A[partitionA - 1];
        int minRightA = (partitionA == m) ? INT_MAX : A[partitionA];
        int maxLeftB = (partitionB == 0) ? INT_MIN : B[partitionB - 1];
        int minRightB = (partitionB == n) ? INT_MAX : B[partitionB];
        if (maxLeftA <= minRightB && maxLeftB <= minRightA) {
            if ((m + n) % 2 == 0)
                return (max(maxLeftA, maxLeftB) + min(minRightA, minRightB)) / 2.0;
            else
                return max(maxLeftA, maxLeftB);
        } else if (maxLeftA > minRightB) high = partitionA - 1;
        else low = partitionA + 1;
    }
    return 0.0;
}`,
          timeComplexity: "O(log(min(M, N))) binary search on shorter array",
          spaceComplexity: "O(1) auxiliary space",
          explanation: "Binary search partitions the combined elements into equal left and right halves such that every element on the left is <= every element on the right.",
          recruiterProTip: "Explain why binary searching the shorter array is faster and prevents out-of-bounds calculations on partitionB."
        },
        {
          id: "goog-3",
          round: "Technical 2 (System Design)",
          type: "System Design",
          title: "Design Google Drive / Scalable Cloud Storage",
          difficulty: "High Frequency",
          frequency: "Asked in Google L4/L5 & Campus Dream Rounds",
          problem: "Design a cloud file synchronization service like Google Drive that handles 1 Billion users, supports fast delta syncing for large files, and guarantees cross-device consistency.",
          codeSnippet: `Architecture Blueprint:
1. Client Side: Block-level chunker (4MB chunks) with rolling hash (Rabin fingerprinting).
2. Synchronization Service: Compares chunk checksums (SHA-256) with cloud to only upload modified deltas.
3. Metadata DB: Spanner / CockroachDB (ACID globally consistent metadata: file path, version, chunk list).
4. Block Storage: Colossus / GCS with geographic replication.
5. Notification Service: WebSockets / Long Polling notifying other synced devices.`,
          timeComplexity: "O(Modified Chunks) upload transfer speed",
          spaceComplexity: "De-duplicated chunk storage across all users",
          explanation: "By decomposing files into 4MB hashed blocks, if a user modifies a 1GB video by changing 10 seconds, only 1 or 2 chunks are re-uploaded rather than the entire 1GB.",
          recruiterProTip: "Highlight concurrency conflict handling: last-write-wins vs branched conflict copies (e.g. filename (Conflicted Copy))."
        },
        {
          id: "goog-4",
          round: "Googliness & Leadership",
          type: "Behavioral / Googliness",
          title: "Handling Ambiguity & Conflicting Stakeholder Priorities",
          difficulty: "High Frequency",
          frequency: "Standard Googliness Interview Dimension",
          problem: "Tell me about a time when you were given ambiguous requirements with tight deadlines, and two stakeholders had conflicting views on what should be built.",
          codeSnippet: `STAR Formula Response:
- Situation: During my campus capstone project, our research faculty wanted a theoretically pure algorithm while our industry mentor demanded a responsive web MVP.
- Task: Align both parties on an incremental delivery milestone without stalling development.
- Action: I scheduled a 30-minute sync, presented a modular architecture decoupling the API backend (for fast UI testing) from the pluggable solver engine (for research tuning).
- Result: Delivered both the MVP ahead of demo day and published a research workshop paper.`,
          timeComplexity: "N/A",
          spaceComplexity: "N/A",
          explanation: "Google evaluates your ability to thrive in ambiguity, disagree and commit constructively, and act with collaborative empathy.",
          recruiterProTip: "Never blame teammates or advisors. Focus on data-driven tradeoffs and proactive consensus building."
        }
      ],
      amazon: [
        {
          id: "amzn-1",
          round: "Technical 1 (DSA & HashMaps)",
          type: "Coding / DSA",
          title: "Design LRU Cache (Least Recently Used)",
          difficulty: "Medium",
          frequency: "Asked in 95% of Amazon SDE Rounds",
          problem: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement LRUCache class with get(key) and put(key, value) both running in strictly O(1) average time complexity.",
          codeSnippet: `class LRUCache {
    struct Node {
        int key, value;
        Node *prev, *next;
        Node(int k, int v) : key(k), value(v), prev(nullptr), next(nullptr) {}
    };
    int capacity;
    unordered_map<int, Node*> map;
    Node *head, *tail;
    void addNode(Node* node) {
        node->next = head->next; node->prev = head;
        head->next->prev = node; head->next = node;
    }
    void removeNode(Node* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }
public:
    LRUCache(int cap) : capacity(cap) {
        head = new Node(0, 0); tail = new Node(0, 0);
        head->next = tail; tail->prev = head;
    }
    int get(int key) {
        if (!map.count(key)) return -1;
        Node* node = map[key];
        removeNode(node); addNode(node);
        return node->value;
    }
    void put(int key, int value) {
        if (map.count(key)) {
            Node* node = map[key];
            node->value = value;
            removeNode(node); addNode(node);
        } else {
            if (map.size() == capacity) {
                Node* lru = tail->prev;
                map.erase(lru->key);
                removeNode(lru); delete lru;
            }
            Node* newNode = new Node(key, value);
            map[key] = newNode; addNode(newNode);
        }
    }
};`,
          timeComplexity: "O(1) for both get() and put()",
          spaceComplexity: "O(capacity) for Doubly Linked List and Hash Map",
          explanation: "A Hash Map provides O(1) key lookups, while a Doubly Linked List with dummy head and tail nodes allows O(1) node additions and removals without edge-case checks.",
          recruiterProTip: "Amazon interviewers always ask how you would make this class thread-safe (ReentrantReadWriteLock or ConcurrentHashMap + fine-grained segment locks)."
        },
        {
          id: "amzn-2",
          round: "Technical 1 (Sliding Window)",
          type: "Coding / DSA",
          title: "Longest Substring Without Repeating Characters",
          difficulty: "Medium",
          frequency: "Top 3 Most Frequent Amazon Online Assessment Questions",
          problem: "Given a string s, find the length of the longest substring without duplicate characters.",
          codeSnippet: `int lengthOfLongestSubstring(string s) {
    unordered_map<char, int> lastSeen;
    int maxLen = 0, start = 0;
    for (int end = 0; end < s.length(); ++end) {
        if (lastSeen.count(s[end])) {
            start = max(start, lastSeen[s[end]] + 1);
        }
        lastSeen[s[end]] = end;
        maxLen = max(maxLen, end - start + 1);
    }
    return maxLen;
}`,
          timeComplexity: "O(N) single pass sliding window",
          spaceComplexity: "O(min(N, M)) where M is alphabet size (ASCII 128 / 256)",
          explanation: "The two pointers define the current valid window. When a repeated character is encountered, the left pointer jumps directly past the previous occurrence.",
          recruiterProTip: "Show the interviewer you can replace the hash map with a fixed 128-element integer array for faster cache locality."
        },
        {
          id: "amzn-3",
          round: "Bar Raiser / Leadership Principles",
          type: "Behavioral / Leadership",
          title: "Customer Obsession & Bias for Action",
          difficulty: "High Frequency",
          frequency: "Tested in every Amazon Bar Raiser round",
          problem: "Tell me about a time when you had to make a decision without having all the information available, prioritizing the customer experience.",
          codeSnippet: `STAR Response Framework:
- Situation: An open-source campus portal had intermittent payment failures during semester enrollment. Logs were incomplete.
- Task: Restore transaction reliability within 4 hours to avoid 2,000 students getting dropped from courses.
- Action: Implemented an idempotent retry queue with exponential backoff on the frontend and added client-side transactional tokens.
- Result: Zero duplicate charges, all enrollments resolved on time.`,
          timeComplexity: "N/A",
          spaceComplexity: "N/A",
          explanation: "Demonstrates 'Customer Obsession', 'Bias for Action', and 'Frugality'.",
          recruiterProTip: "Use 'I' instead of 'we' when describing your individual contributions to satisfy the Bar Raiser rubric."
        }
      ],
      microsoft: [
        {
          id: "msft-1",
          round: "Round 1 (DSA & Trees)",
          type: "Coding / DSA",
          title: "Lowest Common Ancestor (LCA) in Binary Tree",
          difficulty: "Medium",
          frequency: "Asked in 88% of Microsoft Technical Interviews",
          problem: "Given a binary tree, find the lowest common ancestor (LCA) of two given nodes p and q. The LCA is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).",
          codeSnippet: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}`,
          timeComplexity: "O(N) where N is the number of nodes in the binary tree",
          spaceComplexity: "O(H) recursion stack where H is the height of tree (O(N) worst case, O(log N) balanced)",
          explanation: "Post-order bottom-up recursion: If both left and right subtrees return non-null pointers, current root is the LCA. Otherwise pass up the non-null child.",
          recruiterProTip: "Microsoft interviewers frequently follow up with: 'What if parent pointers are available?' (Resolves into Intersection of Two Linked Lists in O(H) time and O(1) space)."
        },
        {
          id: "msft-2",
          round: "Round 1 (Strings & Pointers)",
          type: "Coding / DSA",
          title: "Reverse Words in a String (In-Place Memory)",
          difficulty: "Medium",
          frequency: "Microsoft Classic Interview Question",
          problem: "Given an input string s, reverse the order of the words. The returned string should have words separated by a single space and no leading/trailing spaces.",
          codeSnippet: `string reverseWords(string s) {
    // 1. Reverse entire string
    reverse(s.begin(), s.end());
    int n = s.size(), idx = 0;
    for (int start = 0; start < n; ++start) {
        if (s[start] != ' ') {
            if (idx != 0) s[idx++] = ' ';
            int end = start;
            while (end < n && s[end] != ' ') s[idx++] = s[end++];
            // Reverse current word in-place
            reverse(s.begin() + idx - (end - start), s.begin() + idx);
            start = end;
        }
    }
    s.erase(s.begin() + idx, s.end());
    return s;
}`,
          timeComplexity: "O(N) two-pass in-place traversal",
          spaceComplexity: "O(1) auxiliary space modifying string buffer directly",
          explanation: "Reversing the entire string puts words in correct sequence. Next, two pointers reverse each individual word and remove duplicate whitespace in-place.",
          recruiterProTip: "Demonstrating in-place O(1) memory manipulation proves strong low-level systems and pointer discipline."
        },
        {
          id: "msft-3",
          round: "Round 2 (OOP & Low Level Design)",
          type: "System Design",
          title: "Design an In-Memory File System (LLD)",
          difficulty: "Hard",
          frequency: "Microsoft Signature LLD Problem",
          problem: "Design an in-memory file system with directories and files, supporting mkdir(path), ls(path), addContentToFile(path, content), and readContentFromFile(path).",
          codeSnippet: `class FileSystem {
    struct Node {
        bool isFile = false;
        string content = "";
        unordered_map<string, Node*> children;
    };
    Node* root;
    vector<string> splitPath(const string& path) {
        vector<string> parts;
        stringstream ss(path); string item;
        while (getline(ss, item, '/')) {
            if (!item.empty()) parts.push_back(item);
        }
        return parts;
    }
public:
    FileSystem() { root = new Node(); }
    void mkdir(string path) {
        auto parts = splitPath(path);
        Node* curr = root;
        for (const auto& p : parts) {
            if (!curr->children.count(p)) curr->children[p] = new Node();
            curr = curr->children[p];
        }
    }
    // O(L log L) for sorted directory listings
};`,
          timeComplexity: "O(Path Length) for mkdir, read, write",
          spaceComplexity: "O(Total files + directories)",
          explanation: "A Trie (Prefix Tree) where each node represents either a directory (with a hash map of children) or a file (with content).",
          recruiterProTip: "Microsoft interviewers prioritize modular OOP design: use separate `DirectoryNode` and `FileNode` subclasses."
        }
      ],
      tcs: [
        {
          id: "tcs-1",
          round: "TCS Digital / Prime Coding Round",
          type: "Coding / DSA",
          title: "Trapping Rain Water (Elevation Histogram)",
          difficulty: "Hard",
          frequency: "Highest weightage problem in TCS Prime Coding",
          problem: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
          codeSnippet: `int trap(vector<int>& height) {
    int left = 0, right = height.size() - 1;
    int maxLeft = 0, maxRight = 0, trapped = 0;
    while (left <= right) {
        if (height[left] <= height[right]) {
            if (height[left] >= maxLeft) maxLeft = height[left];
            else trapped += maxLeft - height[left];
            left++;
        } else {
            if (height[right] >= maxRight) maxRight = height[right];
            else trapped += maxRight - height[right];
            right--;
        }
    }
    return trapped;
}`,
          timeComplexity: "O(N) single pass with two pointers",
          spaceComplexity: "O(1) constant auxiliary space",
          explanation: "Water trapped above any bar depends on min(maxLeft, maxRight) - height[i]. Using two pointers moving from both ends eliminates the need for O(N) extra prefix arrays.",
          recruiterProTip: "Solving this in O(1) space rather than using O(N) arrays is the key differentiator between TCS Ninja and TCS Prime offers."
        },
        {
          id: "tcs-2",
          round: "Technical Round (DBMS & SQL)",
          type: "Core CS / SQL",
          title: "Find N-th Highest Salary with Duplicate Handling",
          difficulty: "Medium",
          frequency: "Asked in 90% of TCS Technical Interviews",
          problem: "Write a SQL query to find the N-th highest salary from an Employee table. If there are duplicate salaries, they should share the same rank.",
          codeSnippet: `-- Method 1: Using DENSE_RANK() (ANSI Standard)
WITH RankedSalaries AS (
    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) as rank_num
    FROM Employee
)
SELECT salary FROM RankedSalaries WHERE rank_num = 2 LIMIT 1;

-- Method 2: Subquery without Window Functions
SELECT MAX(salary) FROM Employee 
WHERE salary < (SELECT MAX(salary) FROM Employee);`,
          timeComplexity: "O(N log N) index scan",
          spaceComplexity: "O(1)",
          explanation: "DENSE_RANK() ensures salaries of [100k, 100k, 90k] rank as 1, 1, 2 rather than 1, 1, 3 (which RANK() produces).",
          recruiterProTip: "Always mention DENSE_RANK() first, then provide the subquery fallback to show deep SQL foundation."
        }
      ],
      infosys: [
        {
          id: "infy-1",
          round: "HackWithInfy / Specialist Programmer",
          type: "Coding / DSA",
          title: "Coin Change (Minimum Coins to Make Amount)",
          difficulty: "Medium / Hard",
          frequency: "HackWithInfy Classic Dynamic Programming",
          problem: "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount cannot be made up, return -1.",
          codeSnippet: `int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int i = 1; i <= amount; ++i) {
        for (int coin : coins) {
            if (i - coin >= 0) {
                dp[i] = min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    return (dp[amount] > amount) ? -1 : dp[amount];
}`,
          timeComplexity: "O(Amount * Total Coins) pseudo-polynomial",
          spaceComplexity: "O(Amount) for 1D DP table",
          explanation: "Bottom-up dynamic programming builds the answer from 1 to amount. dp[i] represents the minimum coins needed for sum i.",
          recruiterProTip: "Mention the unbounded knapsack connection and discuss why greedy fails for general coin denominations (e.g. coins [1, 3, 4] for amount 6)."
        },
        {
          id: "infy-2",
          round: "InfyTQ / Technical Interview",
          type: "Core CS / SQL",
          title: "Java 8 Default Methods & Multiple Inheritance Diamond Problem",
          difficulty: "Medium",
          frequency: "Top Core Java question for Specialist Programmer",
          problem: "How does Java 8 resolve the Diamond Problem when a class implements two interfaces that both declare the exact same default method?",
          codeSnippet: `interface A {
    default void log() { System.out.println("A log"); }
}
interface B {
    default void log() { System.out.println("B log"); }
}
class C implements A, B {
    // Must explicitly override to resolve ambiguity
    @Override
    public void log() {
        A.super.log(); // Or B.super.log();
    }
}`,
          timeComplexity: "O(1)",
          spaceComplexity: "O(1)",
          explanation: "Java compiler throws a compile-time ambiguity error unless class C explicitly overrides the method and specifies which interface's super method to invoke via `InterfaceName.super.method()`.",
          recruiterProTip: "Explain the three rules of Java 8 default methods: 1. Classes beat interfaces. 2. Sub-interfaces beat super-interfaces. 3. Explicit override required on conflict."
        }
      ],
      "goldman-sachs": [
        {
          id: "gs-1",
          round: "Technical Round (DSA & Finance)",
          type: "Coding / DSA",
          title: "Best Time to Buy and Sell Stock with Transaction Fee",
          difficulty: "Medium",
          frequency: "Goldman Sachs Core Quant & SWE Round",
          problem: "You are given an array prices where prices[i] is the price of a given stock on the i-th day, and an integer fee representing a transaction fee. Find the maximum profit you can achieve with unlimited transactions.",
          codeSnippet: `int maxProfit(vector<int>& prices, int fee) {
    int cash = 0, hold = -prices[0];
    for (size_t i = 1; i < prices.size(); ++i) {
        cash = max(cash, hold + prices[i] - fee);
        hold = max(hold, cash - prices[i]);
    }
    return cash;
}`,
          timeComplexity: "O(N) single linear pass",
          spaceComplexity: "O(1) constant auxiliary variables",
          explanation: "State machine with two states: `cash` (max profit when not holding a stock) and `hold` (max profit when currently holding a stock).",
          recruiterProTip: "Goldman Sachs evaluates financial optimization mindset: explain how holding overnight risk vs transaction fees interact."
        },
        {
          id: "gs-2",
          round: "Technical Round (Math & Puzzles)",
          type: "Puzzle / Math",
          title: "25 Horses, 5 Tracks Puzzle (Find Top 3)",
          difficulty: "High Frequency",
          frequency: "Legendary Goldman Sachs Interview Puzzle",
          problem: "You have 25 horses and a race track with 5 lanes. What is the minimum number of races needed to determine the 1st, 2nd, and 3rd fastest horses without a stopwatch?",
          codeSnippet: `Logical Proof:
Race 1-5: Divide 25 horses into 5 groups of 5. Race each group (5 races).
Race 6: Race the 5 winners of the previous races.
- Suppose winners order: A1 > B1 > C1 > D1 > E1.
- A1 is guaranteed 1st overall!
- Horses in contention for 2nd and 3rd:
  * From group A: A2, A3
  * From group B: B1, B2
  * From group C: C1
Race 7: Race {A2, A3, B1, B2, C1}.
Total Races = 5 + 1 + 1 = 7 Races!`,
          timeComplexity: "O(1) logical deduction",
          spaceComplexity: "O(1)",
          explanation: "7 races is the proven minimum. All horses eliminated by transitivity do not need further racing.",
          recruiterProTip: "Structure your explanation by drawing a 5x5 grid and striking out horses that mathematically cannot finish in the top 3."
        }
      ],
      adobe: [
        {
          id: "adbe-1",
          round: "Technical Round 1 (Graphs & Memory)",
          type: "Coding / DSA",
          title: "Clone Graph (Deep Copy with Adjacency List)",
          difficulty: "Medium",
          frequency: "Asked in 91% of Adobe SWE Rounds",
          problem: "Given a reference of a node in a connected undirected graph, return a deep copy (clone) of the graph. Each node contains a value and a list of its neighbors.",
          codeSnippet: `Node* cloneGraph(Node* node) {
    if (!node) return nullptr;
    unordered_map<Node*, Node*> copies;
    queue<Node*> q;
    q.push(node);
    copies[node] = new Node(node->val);
    while (!q.empty()) {
        Node* curr = q.front(); q.pop();
        for (Node* neighbor : curr->neighbors) {
            if (!copies.count(neighbor)) {
                copies[neighbor] = new Node(neighbor->val);
                q.push(neighbor);
            }
            copies[curr]->neighbors.push_back(copies[neighbor]);
        }
    }
    return copies[node];
}`,
          timeComplexity: "O(V + E) where V = vertices, E = edges",
          spaceComplexity: "O(V) for visited clone map and BFS queue",
          explanation: "Breadth-First Search (BFS) with a hash map mapping original pointers to their cloned counterparts prevents infinite recursion loops in cyclic graphs.",
          recruiterProTip: "Adobe's creative tooling relies heavily on graph scene trees. Explain how memory isolation prevents mutating the original graph."
        },
        {
          id: "adbe-2",
          round: "Technical Round 2 (C++ & Concurrency)",
          type: "Core CS / SQL",
          title: "C++ Smart Pointers & Breaking Circular Reference Cycles",
          difficulty: "High Frequency",
          frequency: "Signature Adobe C++ Systems Question",
          problem: "Explain the difference between std::shared_ptr and std::weak_ptr. How does std::weak_ptr resolve memory leaks caused by circular references in cyclic graphs or tree parent-child pointers?",
          codeSnippet: `struct Node {
    std::shared_ptr<Node> child;
    std::weak_ptr<Node> parent; // Prevents cycle!
    ~Node() { cout << "Node destroyed\n"; }
};

int main() {
    auto parent = std::make_shared<Node>();
    auto child = std::make_shared<Node>();
    parent->child = child;
    child->parent = parent; // Does not increment ref count!
    return 0; // Both nodes correctly freed!
}`,
          timeComplexity: "O(1)",
          spaceComplexity: "O(1) control block overhead",
          explanation: "std::shared_ptr increments the strong reference count in the control block. If two objects hold shared_ptrs to each other, the reference count never drops to 0, causing a permanent memory leak. std::weak_ptr observes the object without incrementing the strong reference count, breaking the cycle.",
          recruiterProTip: "Mention how to safely access a weak_ptr by calling `.lock()` to obtain a temporary shared_ptr that guards against race conditions."
        }
      ]
    },

    // DEDICATED APTITUDE TEST BANK
    aptitudeTests: [
      {
        id: "apt-1",
        section: "Quantitative",
        topic: "Time & Work",
        difficulty: "Medium",
        question: "A can complete a piece of software development in 12 days, and B can complete the same work in 18 days. They worked together for 4 days, after which A had to leave. In how many more days will B finish the remaining work alone?",
        options: ["6 days", "8 days", "10 days", "5 days"],
        correctIndex: 1,
        formulaHint: "Work Rate: Rate(A) = 1/12, Rate(B) = 1/18. Work in 4 days = 4 * (1/12 + 1/18).",
        shortcut: "LCM of (12, 18) = 36 units. Efficiency of A = 3 units/day, B = 2 units/day. Combined = 5 units/day. 4 days * 5 = 20 units done. Remaining = 16 units. B takes 16 / 2 = 8 days.",
        explanation: "Total Work = 36 units. A's efficiency = 3 units/day, B's efficiency = 2 units/day. In 4 days, together they complete 4 * (3 + 2) = 20 units. Remaining work = 36 - 20 = 16 units. B finishes remaining alone in 16 / 2 = 8 days."
      },
      {
        id: "apt-2",
        section: "Quantitative",
        topic: "Speed, Distance & Trains",
        difficulty: "Medium",
        question: "A train traveling at 72 km/h crosses a platform of length 250 meters in 26 seconds. What is the length of the train?",
        options: ["270 meters", "250 meters", "220 meters", "300 meters"],
        correctIndex: 0,
        formulaHint: "Speed in m/s = Speed in km/h * (5/18). Total Distance = Length of Train + Length of Platform = Speed * Time.",
        shortcut: "72 * (5/18) = 20 m/s. In 26 seconds, total distance = 20 * 26 = 520 m. Train length = 520 - 250 = 270 m.",
        explanation: "Convert speed: 72 * (5/18) = 20 m/s. Total distance covered while crossing platform = Speed * Time = 20 * 26 = 520 meters. Train Length = Total Distance - Platform Length = 520 - 250 = 270 meters."
      },
      {
        id: "apt-3",
        section: "Logical",
        topic: "Syllogisms & Deductions",
        difficulty: "Medium",
        question: "Statements:\n1. All algorithms are programs.\n2. Some programs are scripts.\nConclusions:\nI. Some algorithms are scripts.\nII. Some programs are algorithms.",
        options: ["Only conclusion I follows", "Only conclusion II follows", "Either I or II follows", "Both I and II follow"],
        correctIndex: 1,
        formulaHint: "A 'All A are B' statement automatically implies 'Some B are A'. However, 'All A are B' and 'Some B are C' does not guarantee that 'Some A are C'.",
        shortcut: "All Algorithms (A) are inside Programs (P). Thus, part of Programs is Algorithms (II is true). Scripts (S) overlap with Programs (P), but may not touch Algorithms (A) (I is uncertain).",
        explanation: "Since all algorithms are programs, the intersection of programs and algorithms is non-empty, so 'Some programs are algorithms' definitely follows. However, scripts only overlap with programs and might not overlap with algorithms, so Conclusion I does not necessarily follow."
      },
      {
        id: "apt-4",
        section: "Logical",
        topic: "Blood Relations & Coded Logic",
        difficulty: "Hard",
        question: "Pointing to a photograph of a tech startup founder, Ananya says: 'He is the only son of the father of my daughter's mother.' How is the person in the photograph related to Ananya?",
        options: ["Brother", "Father", "Husband", "Uncle"],
        correctIndex: 0,
        formulaHint: "Break backwards: 'My daughter's mother' -> Ananya herself. 'Father of Ananya' -> Ananya's father. 'Only son of Ananya's father' -> Ananya's brother.",
        shortcut: "Ananya's daughter's mother = Ananya. Father of Ananya = Her Father. The only son of her father = Her Brother.",
        explanation: "Step 1: 'My daughter's mother' refers to Ananya herself (since Ananya is female).\nStep 2: 'The father of my daughter's mother' is Ananya's father.\nStep 3: 'The only son of Ananya's father' must be Ananya's brother. Therefore, the person in the photograph is her brother."
      },
      {
        id: "apt-5",
        section: "Verbal",
        topic: "Sentence Correction & Vocabulary",
        difficulty: "Medium",
        question: "Identify the grammatically sound sentence among the following choices:",
        options: [
          "Neither the frontend engineers nor the lead architect were available for the code deployment.",
          "Neither the frontend engineers nor the lead architect was available for the code deployment.",
          "Neither the frontend engineers or the lead architect were available for the code deployment.",
          "Neither the frontend engineers nor the lead architect are been available for the code deployment."
        ],
        correctIndex: 1,
        formulaHint: "Subject-Verb Agreement with 'Neither... nor': The verb agrees with the subject closest to it.",
        shortcut: "Closest subject is 'the lead architect' (singular). Hence, the verb must be 'was', not 'were'.",
        explanation: "In correlative conjunctions like 'Neither... nor' and 'Either... or', the verb agrees in number with the closer subject. Here, 'lead architect' is singular and immediately precedes the verb, so the singular verb 'was' is required."
      },
      {
        id: "apt-6",
        section: "Data Interpretation",
        topic: "Campus Placement Statistics Analysis",
        difficulty: "Hard",
        question: "In 2025, CSE branch had 600 eligible students and placed 90%. In 2026, eligible students grew by 20% and 540 students were placed. What was the percentage point change in placement rate from 2025 to 2026?",
        options: ["Increased by 5%", "Decreased by 15%", "Decreased by 25%", "No change (0%)"],
        correctIndex: 1,
        formulaHint: "2025 Rate = 90%. 2026 Eligible = 600 * 1.20 = 720. 2026 Rate = (540 / 720) * 100%. Percentage Point Difference = 2026 Rate - 2025 Rate.",
        shortcut: "720 eligible in 2026. 540 / 720 = 3/4 = 75%. Rate dropped from 90% to 75% -> -15 percentage points.",
        explanation: "2025 Placement Rate = 90%.\nIn 2026, eligible students = 600 * 1.20 = 720 students.\n2026 Placement Rate = (540 / 720) * 100 = 75%.\nPercentage point change = 75% - 90% = -15 percentage points (a decrease of 15%)."
      }
    ],

    // DEDICATED PROGRAMMING QUESTIONS QUIZ
    programmingQuestions: [
      {
        id: "prog-1",
        language: "C++",
        type: "Output Prediction",
        difficulty: "Medium",
        title: "Virtual Functions & Polymorphism",
        question: "What will be printed to the console when executing the following C++ code?",
        codeSnippet: `#include <iostream>
using namespace std;

class Base {
public:
    virtual void show() { cout << "Base::show "; }
    void print() { cout << "Base::print "; }
};

class Derived : public Base {
public:
    void show() override { cout << "Derived::show "; }
    void print() { cout << "Derived::print "; }
};

int main() {
    Base* b = new Derived();
    b->show();
    b->print();
    return 0;
}`,
        options: [
          "Derived::show Base::print ",
          "Derived::show Derived::print ",
          "Base::show Base::print ",
          "Compilation error: cannot override show"
        ],
        correctIndex: 0,
        timeComplexity: "O(1)",
        spaceComplexity: "O(1) vtable lookup",
        explanation: "`show()` is declared `virtual` in `Base`, so `b->show()` uses dynamic dispatch (vtable) and calls `Derived::show`. In contrast, `print()` is non-virtual, so `b->print()` resolves at compile time using the static pointer type `Base*`, calling `Base::print`."
      },
      {
        id: "prog-2",
        language: "Python",
        type: "Bug Finding & Optimization",
        difficulty: "Hard",
        title: "Mutable Default Arguments Gotcha",
        question: "What will `print(append_to([1]))` followed by `print(append_to([2]))` and `print(append_to())` output in Python?",
        codeSnippet: `def append_to(element, target=[]):
    target.append(element)
    return target

print(append_to(10))
print(append_to(20))`,
        options: [
          "[10] then [10, 20]",
          "[10] then [20]",
          "[10, 20] then [10, 20]",
          "TypeError: cannot mutate default argument"
        ],
        correctIndex: 0,
        timeComplexity: "O(1) amortized",
        spaceComplexity: "O(K) shared heap",
        explanation: "In Python, default arguments are evaluated only once when the function is defined, NOT each time the function is called. Because `target=[]` is a mutable list, successive calls modify the exact same list instance in memory."
      },
      {
        id: "prog-3",
        language: "Java",
        type: "Complexity & Data Structures",
        difficulty: "Medium",
        title: "HashMap Collision Resolution",
        question: "In Java 8 and later, how does `java.util.HashMap` handle high-frequency hash collisions in a single bucket once the collision threshold (TREEIFY_THRESHOLD = 8) is exceeded?",
        options: [
          "Converts the linked list bucket into a Red-Black Balanced Tree (TreeNode) reducing lookup from O(N) to O(log N)",
          "Throws a `HashCollisionException` and terminates the JVM",
          "Doubles the table capacity and rehashes without changing the bucket structure",
          "Switches to Quadratic Probing open addressing"
        ],
        correctIndex: 0,
        timeComplexity: "O(log N) worst case per bucket",
        spaceComplexity: "O(1) per node overhead",
        explanation: "Java 8 introduced treeification of buckets. When a bucket exceeds 8 nodes and the table capacity is at least 64, the linked list is transformed into a Red-Black Tree, preventing Denial of Service (DoS) attacks that exploit hash collisions."
      },
      {
        id: "prog-4",
        language: "DSA",
        type: "Algorithm Dry Run",
        difficulty: "Hard",
        title: "Kadane's Algorithm for Maximum Subarray",
        question: "Given `nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]`, what is the maximum contiguous subarray sum and which subarray achieves it?",
        codeSnippet: `int maxSubArray(vector<int>& nums) {
    int max_so_far = nums[0], curr_max = nums[0];
    for (size_t i = 1; i < nums.size(); ++i) {
        curr_max = max(nums[i], curr_max + nums[i]);
        max_so_far = max(max_so_far, curr_max);
    }
    return max_so_far;
}`,
        options: [
          "6, achieved by [4, -1, 2, 1]",
          "7, achieved by [1, -3, 4, -1, 2, 1]",
          "5, achieved by [4, -1, 2]",
          "4, achieved by [4]"
        ],
        correctIndex: 0,
        timeComplexity: "O(N) single pass",
        spaceComplexity: "O(1) constant space",
        explanation: "Kadane's algorithm maintains the maximum subarray ending at the current index. The subarray `[4, -1, 2, 1]` has sum: 4 + (-1) + 2 + 1 = 6, which is strictly the highest contiguous sum."
      },
      {
        id: "prog-5",
        language: "JavaScript",
        type: "Async Execution",
        difficulty: "Medium",
        title: "Promise Chaining & Async/Await",
        question: "What is the logged output of the following JavaScript async function?",
        codeSnippet: `async function test() {
    console.log('A');
    await Promise.resolve();
    console.log('B');
}
test();
console.log('C');`,
        options: [
          "A, C, B",
          "A, B, C",
          "C, A, B",
          "A, undefined, C"
        ],
        correctIndex: 0,
        timeComplexity: "O(1)",
        spaceComplexity: "O(1)",
        explanation: "`console.log('A')` executes synchronously. The `await Promise.resolve()` pauses the async function and puts the remainder of `test()` into the microtask queue. `console.log('C')` runs synchronously. Finally, the microtask runs and outputs 'B'."
      }
    ],

    // DEDICATED TECHNICAL INTERVIEW SIMULATOR
    technicalInterviewQuestions: [
      {
        id: "tech-1",
        subject: "Operating Systems",
        title: "Process vs. Thread & Context Switching",
        difficulty: "High Frequency",
        frequency: "Asked in 92% of Tier-1 Tech Interviews",
        companyTags: ["Google", "Amazon", "Microsoft", "TCS Prime"],
        question: "Explain the fundamental difference between a Process and a Thread. Why is thread context switching substantially faster than process context switching?",
        keyPoints: [
          "Address Space: Processes have isolated virtual memory spaces; threads within the same process share code, data, heap, and open files.",
          "Context Switching Overhead: Process context switch requires invalidating the TLB (Translation Lookaside Buffer) and switching page tables (CR3 register in x86).",
          "Communication: Processes require IPC (pipes, shared memory, sockets); threads communicate directly via shared memory (requiring mutexes/locks).",
          "Failure Blast Radius: A crash in one thread can corrupt shared heap and terminate the entire process; process crashes are memory-isolated."
        ],
        modelAnswer: "A Process is an independent executing program with its own dedicated address space, file handles, and resources managed by the OS kernel. A Thread (lightweight process) is an execution unit within a process that shares the same virtual address space, heap memory, and open file descriptors with sibling threads, maintaining only its own program counter, registers, and private stack.\n\nThread context switching is dramatically faster because the MMU (Memory Management Unit) page directory pointers remain untouched. In a process context switch, the OS must reload page tables, which invalidates the Translation Lookaside Buffer (TLB) cache, causing severe CPU cache misses on subsequent memory accesses. A thread context switch only requires saving and restoring register state and stack pointers.",
        followUpQuestions: [
          "What happens if two threads concurrently execute `count++`? How do atomic instructions (CAS - Compare-And-Swap) resolve this?",
          "What is user-level threading vs kernel-level threading? What are Goroutines and Python Greenlets?"
        ]
      },
      {
        id: "tech-2",
        subject: "DBMS & SQL",
        title: "Database Indexing & B+ Trees vs Hash Index",
        difficulty: "High Frequency",
        frequency: "Asked in 88% of Backend & Fullstack Rounds",
        companyTags: ["Amazon", "Microsoft", "Oracle", "Uber"],
        question: "How does a B+ Tree index work internally? Why is a B+ Tree preferred over a Hash Index in relational databases like PostgreSQL and MySQL?",
        keyPoints: [
          "Disk Block Utilization: B+ Trees have a high fanout (branching factor 100-500+), meaning a tree of height 3-4 can index billions of records with minimal disk seeks.",
          "Range Queries: B+ Tree leaf nodes are doubly/singly linked in sorted sequence, enabling fast range scans (`WHERE age BETWEEN 20 AND 30`) in O(log N + K).",
          "Hash Index Limitation: Hash indices only support point lookups (`WHERE id = 5`) in O(1) and cannot perform range queries or partial prefix matches (`LIKE 'abc%'`).",
          "Internal vs Leaf Nodes: In B+ Trees, internal nodes only hold keys for routing; actual record pointers/data reside solely in leaves."
        ],
        modelAnswer: "A B+ Tree is a self-balancing N-ary search tree optimized for systems that read and write large blocks of memory. Unlike traditional binary trees, each node in a B+ Tree can hold hundreds of keys, keeping the tree exceptionally shallow (typically height 3 or 4). All data records or tuple pointers reside strictly in the leaf nodes, while internal nodes store only guiding keys.\n\nWhile a Hash Index provides O(1) point lookups, it fails completely on range queries (`WHERE salary > 50000`), sorting (`ORDER BY created_at`), or prefix searches (`LIKE 'LPU%'`). In a B+ Tree, because all leaf nodes are connected via a linked list in sorted order, once the start key is located in O(log N) time, range scans execute as a blazing fast sequential leaf traversal.",
        followUpQuestions: [
          "What is the difference between a Clustered Index and a Non-Clustered (Secondary) Index?",
          "How do composite indexes work, and what is the 'Leftmost Prefix' rule?"
        ]
      },
      {
        id: "tech-3",
        subject: "Computer Networks",
        title: "TCP 3-Way Handshake & TCP vs UDP",
        difficulty: "High Frequency",
        frequency: "Asked in 85% of Core Tech Interviews",
        companyTags: ["Google", "Cisco", "TCS", "Infosys"],
        question: "Describe the step-by-step mechanism of the TCP 3-Way Handshake. Why is a 2-way handshake insufficient?",
        keyPoints: [
          "SYN (Synchronize): Client sends SYN with random Initial Sequence Number (ISN_c).",
          "SYN-ACK: Server acknowledges with ACK = ISN_c + 1 and sends its own SYN with ISN_s.",
          "ACK: Client acknowledges server's ISN with ACK = ISN_s + 1. Connection established.",
          "Why 2-way fails: Duplicate delayed SYN packets from older discarded connections could cause the server to allocate resources for a dead phantom connection without client confirmation."
        ],
        modelAnswer: "The TCP 3-Way Handshake establishes a reliable bidirectional connection between client and server:\n1. SYN: The client chooses an Initial Sequence Number (e.g., Seq=X) and sends a SYN packet to the server to establish communication.\n2. SYN-ACK: The server responds with SYN-ACK, acknowledging the client's sequence number (Ack=X+1) and proposing its own unique sequence number (Seq=Y).\n3. ACK: The client acknowledges the server's sequence number (Ack=Y+1). Both sides now have confirmed bidirectional communication.\n\nA 2-way handshake is insufficient because network packets can be delayed in transit. If an old duplicated SYN packet arrives at the server after a previous connection closed, a 2-way handshake would cause the server to believe a new connection is active and waste resources, while the client has no idea. The 3rd ACK verifies the client is actually alive and wants this session.",
        followUpQuestions: [
          "What is the TCP TIME_WAIT state, and why is it 2 * MSL (Maximum Segment Lifetime)?",
          "Why does HTTP/3 switch from TCP to QUIC (over UDP)?"
        ]
      },
      {
        id: "tech-4",
        subject: "System Design",
        title: "Design a Scalable Distributed URL Shortener (TinyURL)",
        difficulty: "High Frequency",
        frequency: "Top System Design Question for Tech Recruits",
        companyTags: ["Google", "Amazon", "Meta", "Microsoft"],
        question: "How would you design a highly scalable URL Shortening service like TinyURL that handles 500 million new URLs per month with low latency?",
        keyPoints: [
          "Capacity Estimation: 500M URLs/month * 500 bytes = ~250 GB/month. 5 years storage = ~15 TB. Heavy read-to-write ratio (100:1).",
          "Short Key Generation: Base62 encoding ([a-zA-Z0-9]). With 7 characters, 62^7 = ~3.5 Trillion unique combinations.",
          "Collision Prevention: Use a centralized Key Generation Service (KGS) or Twitter Snowflake / DB auto-increment offset to avoid hash collisions.",
          "Caching: Redis cluster caching top 20% hot URLs (80-20 Pareto rule) for sub-10ms redirects.",
          "Database: NoSQL key-value store (DynamoDB or Cassandra) for massive horizontal partitioning on short_key."
        ],
        modelAnswer: "To design TinyURL for 500M URLs/month:\n1. Encoding: A 7-character Base62 string (a-z, A-Z, 0-9) yields 62^7 ≈ 3.5 trillion URLs, sufficient for decades.\n2. Key Generation: Instead of hashing long URLs with MD5 (which causes collisions and requires deduplication), we pre-generate unique 64-bit IDs using a distributed Key Generation Service (KGS) or distributed sequence generator (Snowflake), and encode the ID to Base62.\n3. Data Storage: Store mappings in Cassandra or DynamoDB: `{short_hash (PK), original_url, user_id, created_at, expires_at}`. NoSQL scales horizontally across shards.\n4. Caching: Since read traffic is 100x write traffic, cache the top 20% most active URLs in a Redis cluster with an LRU eviction policy, serving redirects directly from RAM in <5ms.\n5. Redirects: Return HTTP 302 (Found) for analytics tracking, or HTTP 301 (Moved Permanently) for maximum browser-side caching.",
        followUpQuestions: [
          "How would you handle URL expiration and cleanup without slowing down active reads?",
          "How would you prevent malicious users from spamming the service (Rate Limiting via Token Bucket)?"
        ]
      }
    ],

    // DEDICATED HR & BEHAVIORAL INTERVIEW SIMULATOR
    hrInterviewQuestions: [
      {
        id: "hr-1",
        category: "Introduction",
        title: "Tell Me About Yourself (The Elevator Pitch)",
        question: "Walk me through your background and tell me about yourself.",
        recruiterIntent: "Testing communication structure, self-awareness, passion for technology, and relevance to the specific job role.",
        dosAndDonts: {
          dos: [
            "Use the 'Present -> Past -> Future' structure: Current studies & focus -> Key technical projects & achievements -> Why this specific company.",
            "Highlight measurable results: Hackathons won, GitHub open-source contributions, real user impact.",
            "Keep response strictly between 90 to 120 seconds."
          ],
          donts: [
            "Do not recite your high school marks, family history, or hobbies like playing cricket unless directly relevant.",
            "Do not merely read your resume line by line."
          ]
        },
        starFramework: {
          situation: "Currently a pre-final year Computer Science student at LPU specializing in Full-Stack Systems and AI.",
          task: "Built multiple production-grade engineering applications, including scalable web platforms and competitive coding.",
          action: "Mastered Data Structures, solved 400+ LeetCode problems, and led a 4-person team to build a campus real-time portal.",
          result: "Eager to contribute as a Software Engineer at your company to build resilient, distributed systems."
        },
        sampleAnswer: "\"Hello! I am a pre-final year Computer Science Engineering student at Lovely Professional University, with a strong focus on distributed backend systems and algorithm optimization. Over the past three years, I've solved over 400 algorithmic problems across LeetCode and Codeforces, and developed production-ready projects including an AI student ecosystem with dual SQLite and IndexedDB persistence.\n\nMost recently, I led a 4-member agile engineering pod to build an automated proctoring platform that reduced latency by 35%. What excites me most about this role at your company is your engineering culture around massive scalability and innovation, and I'm eager to bring my problem-solving skills and passion for clean code to your engineering team.\""
      },
      {
        id: "hr-2",
        category: "Behavioral & Conflict",
        title: "Handling Team Conflict (STAR Method)",
        question: "Describe a time when you had a strong disagreement with a teammate on a project. How did you handle it?",
        recruiterIntent: "Assessing emotional intelligence, collaborative maturity, conflict resolution without ego, and data-driven decision making.",
        dosAndDonts: {
          dos: [
            "Always use the STAR format: Situation, Task, Action, Result.",
            "Focus on the technical problem, never personal attacks or blaming.",
            "Demonstrate how you listened, ran objective benchmark experiments, and unified the team."
          ],
          donts: [
            "Never say 'I have never had any disagreements with anyone'—recruiters view this as dishonest.",
            "Never badmouth past teammates or professors."
          ]
        },
        starFramework: {
          situation: "During a 36-hour hackathon, my teammate wanted to use MongoDB while I advocated for PostgreSQL.",
          task: "We had only 4 hours to finalize schema design and could not afford a delayed deadlock.",
          action: "I arranged a 15-minute whiteboard session where we listed our specific queries: ACID financial transactions vs raw unstructured logging. Seeing our relations required multi-table joins, we agreed PostgreSQL was technically optimal.",
          result: "We integrated PostgreSQL smoothly, completed the submission 2 hours early, and won 2nd place among 80 teams."
        },
        sampleAnswer: "\"During our university capstone hackathon, our 4-person team was divided on database architecture: one engineer strongly advocated for MongoDB for schema flexibility, while I argued for PostgreSQL because our application handled financial token transactions requiring ACID compliance.\n\nRather than engaging in an ideological debate, I proposed a 15-minute objective evaluation. We mapped out our top 5 critical queries on a whiteboard. When we examined our entity relationships, we realized we needed strict foreign key integrity to prevent orphaned transaction logs. By focusing on data requirements rather than personal preferences, my teammate agreed PostgreSQL was the right technical choice. We built a prototype, deployed on time, and our project secured second place out of 80 teams.\""
      },
      {
        id: "hr-3",
        category: "Self-Awareness",
        title: "What is Your Greatest Weakness?",
        question: "What is your biggest weakness, and what steps are you taking to improve it?",
        recruiterIntent: "Looking for genuine vulnerability, self-awareness, and an active self-improvement growth mindset.",
        dosAndDonts: {
          dos: [
            "Pick a real, non-fatal professional weakness (e.g. public speaking hesitation, over-engineering early prototypes, difficulty delegating).",
            "Clearly explain the concrete steps, routines, or tools you are actively using to conquer it.",
            "Highlight the progress you have made so far."
          ],
          donts: [
            "Never give fake humblebrag answers like 'I'm too much of a perfectionist' or 'I work too hard'.",
            "Do not name a core disqualifier like 'I miss deadlines' or 'I don't like collaborating with people'."
          ]
        },
        starFramework: {
          situation: "In earlier projects, I had a tendency to over-engineer solutions upfront by adding microservices and complex abstractions before validating the core MVP.",
          task: "I needed to balance architectural elegance with rapid shipping velocity.",
          action: "I adopted the YAGNI (You Aren't Gonna Need It) principle and began using 2-week time-boxed agile sprints with strict MVP criteria.",
          result: "In my recent projects, I shipped functional MVPs 40% faster while keeping code modular enough to refactor only when user load demanded it."
        },
        sampleAnswer: "\"Earlier in my engineering journey, my biggest weakness was a tendency to over-engineer solutions upfront. For example, on a simple student project, I spent days designing a distributed microservices event queue before we had even built the basic user flow.\n\nI realized that premature optimization hurts shipping velocity. To address this, I adopted the 'You Aren't Gonna Need It' (YAGNI) mindset and began using strict MVP checklists with sprint deadlines. I now prioritize building the simplest clean solution that works, instrumenting it with metrics, and only refactoring when real scale demands it. This change allowed my team to deliver our last project two weeks ahead of schedule.\""
      },
      {
        id: "hr-4",
        category: "Company Alignment",
        title: "Why Do You Want to Join Our Company?",
        question: "Why do you specifically want to join our organization over other campus recruiters?",
        recruiterIntent: "Checking if you did deep homework on their products, tech stack, company values, and recent news, or if you're just mass-applying.",
        dosAndDonts: {
          dos: [
            "Mention specific products, tech engineering blogs, or recent announcements from the company.",
            "Connect your personal skills and career aspirations with their actual engineering challenges.",
            "Reference their leadership principles or company culture."
          ],
          donts: [
            "Never say 'Because of the high salary package and campus prestige'.",
            "Do not give generic answers that could apply to any company."
          ]
        },
        starFramework: {
          situation: "I have been following your engineering team's open-source contributions and architecture blog.",
          task: "I want to work where high-scale distributed systems and rapid innovation are standard operating procedure.",
          action: "Studied your recent migration to edge compute and cloud microservices, which directly aligns with my hands-on backend projects.",
          result: "Ready to make immediate, high-impact contributions to your backend platform from day one."
        },
        sampleAnswer: "\"I have closely followed your engineering blog, especially your recent case study on optimizing API latency across global edge nodes. That level of engineering rigor deeply aligns with my passion for performance optimization.\n\nFurthermore, through talking to LPU alumni currently working at your firm, I learned about your mentorship culture and internal hackathons where junior engineers are encouraged to propose and build new architecture features. Given my background in building high-throughput backend APIs and my drive to solve complex scale challenges, I know this is an environment where I can both contribute immediately and grow into a world-class engineer.\""
      }
    ],

    resumeTips: [
      { rule: "1 Page Constraint", desc: "Keep standard undergraduate resumes strictly to one page with zero fluff." },
      { rule: "Action + Context + Metric (Google XYZ Formula)", desc: "e.g., 'Engineered XYZ microservice reducing API latency by 42% for 10,000 daily active users.'" },
      { rule: "Clean ATS Single-Column Layout", desc: "Avoid complex multi-column tables, graphics, or icons that choke ATS parsers like Workday and Greenhouse." },
      { rule: "Direct Live Links", desc: "Include clickable links for GitHub, LinkedIn, deployed live demo, and competitive coding handles." }
    ]
  },

  // 2. PEER LEARNING DATA
  peerLearning: {
    studyPods: [
      {
        id: "pod-1",
        title: "LeetCode 75 Daily Sprints",
        domain: "Competitive Coding",
        membersCount: 42,
        maxMembers: 50,
        meetingSchedule: "Daily 9:00 PM IST (Google Meet)",
        moderator: "Aarav Sharma (Ex-Amazon Intern)",
        tags: ["DSA", "LeetCode", "Blind75", "InterviewPrep"],
        description: "Solve 2 problems every day, discuss edge cases, conduct peer mock interviews every Saturday."
      },
      {
        id: "pod-2",
        title: "Full-Stack Next.js & AI Agents",
        domain: "Web & AI Engineering",
        membersCount: 28,
        maxMembers: 35,
        meetingSchedule: "Tue & Thu 7:30 PM IST",
        moderator: "Priya Patel (Final Year B.Tech CSE)",
        tags: ["React", "Next.js", "LangChain", "Supabase"],
        description: "Building production SaaS apps in cohorts. Everyone builds and ships 1 MVP every month."
      },
      {
        id: "pod-3",
        title: "GATE CSE & Core Systems 2027",
        domain: "Higher Studies & Exam Prep",
        membersCount: 35,
        maxMembers: 60,
        meetingSchedule: "Mon, Wed, Fri 6:00 PM IST",
        moderator: "Rohan Varma (GATE AIR 148 Aspirant)",
        tags: ["OS", "DBMS", "Computer Networks", "Algorithms"],
        description: "Solving previous 20 years GATE questions with deep theoretical proof and mock tests."
      },
      {
        id: "pod-4",
        title: "Campus AI & Machine Learning Research Pod",
        domain: "AI/ML Research",
        membersCount: 19,
        maxMembers: 25,
        meetingSchedule: "Sundays 11:00 AM IST",
        moderator: "Dr. Sandeep K. / Ananya Rao",
        tags: ["PyTorch", "LLMs", "Computer Vision", "Research Paper"],
        description: "Reading NeurIPS & CVPR papers weekly, reproducing SOTA models on Google Colab & Kaggle."
      }
    ],
    peerProfiles: [
      {
        id: "peer-1",
        name: "Vikram Malhotra",
        department: "CSE, 3rd Year",
        targetCompany: "Google / Atlassian",
        skills: ["C++", "Dynamic Programming", "System Design"],
        availability: "Evenings 8 PM - 11 PM",
        rating: "4.9 ⭐ (18 peer reviews)",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        bio: "Solved 600+ problems on LeetCode (Knight 1980). Looking for a mock interview buddy for Graph & DP problems."
      },
      {
        id: "peer-2",
        name: "Sneha Mukherjee",
        department: "IT, Final Year",
        targetCompany: "Amazon / Microsoft",
        skills: ["Java", "Spring Boot", "Microservices", "Docker"],
        availability: "Weekends & Alternate Evenings",
        rating: "4.8 ⭐ (14 peer reviews)",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
        bio: "Backend developer looking for someone to collaborate on Low Level System Design and Amazon Leadership scenarios."
      },
      {
        id: "peer-3",
        name: "Gurpreet Singh",
        department: "ECE, 3rd Year",
        targetCompany: "Qualcomm / Texas Instruments",
        skills: ["Embedded C", "Verilog", "IoT", "ROS"],
        availability: "Daily 5 PM - 7 PM",
        rating: "4.95 ⭐ (22 peer reviews)",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        bio: "Robotics and Embedded systems enthusiast. Happy to help CS folks understand hardware/firmware interface."
      }
    ],
    discussions: [
      {
        id: 101,
        title: "How to master Dynamic Programming if recursion makes my head spin?",
        author: "Aditya Jain",
        timeAgo: "2 hours ago",
        upvotes: 34,
        repliesCount: 8,
        tags: ["DSA", "Beginner", "DynamicProgramming"],
        topAnswer: "Start with Memoization (Top-down) before Tabulation! Write standard recursion with base conditions, then just introduce an array/map caching your state parameters. Look at 0/1 Knapsack variations first."
      },
      {
        id: 102,
        title: "Best roadmap for System Design for 0-2 years experienced campus placements?",
        author: "Simran Kaur",
        timeAgo: "5 hours ago",
        upvotes: 52,
        repliesCount: 12,
        tags: ["SystemDesign", "InterviewPrep", "HLD"],
        topAnswer: "Focus 80% on Low-Level Design (OOP, SOLID principles, Design Patterns like Factory, Singleton, Strategy) and 20% on High-Level basics (Load balancers, Caching with Redis, SQL vs NoSQL sharding)."
      }
    ]
  },

  // 3. STARTUP & INCUBATOR DATA
  startup: {
    incubatedStartups: [
      {
        id: "startup-1",
        name: "CampusBite AI",
        tagline: "Autonomous Smart Cafeteria Ordering & Zero-Waste Food Redistribution",
        founder: "Tanmay Singhal & Team (B.Tech CSE)",
        stage: "Pre-Seed (₹15 Lakh Grant Won)",
        traction: "3,200 active campus daily orders, 4 Cafeterias onboarded",
        category: "FoodTech / Sustainability",
        lookingFor: ["Flutter Mobile Dev", "Campus Growth Lead"],
        description: "An AI-powered smart queue management and dining system that predicts meal demand to cut campus food waste by 65%."
      },
      {
        id: "startup-2",
        name: "AeroInspect Labs",
        tagline: "Autonomous Solar Panel & Infrastructure Inspection Drones",
        founder: "Manish Chawla (B.Tech Robotics)",
        stage: "Seed Funded (₹50 Lakh by Punjab Angels)",
        traction: "12 MW solar farms inspected, 3 B2B enterprise contracts",
        category: "DroneTech / CleanTech",
        lookingFor: ["Embedded Firmware Engineer", "Computer Vision Specialist"],
        description: "Thermal imaging drone system that identifies micro-cracks in solar PV panels with 99.4% precision using edge AI."
      },
      {
        id: "startup-3",
        name: "KisanDost",
        tagline: "Vernacular Multilingual Soil & Crop Disease AI Advisor for Rural India",
        founder: "Harjot Kaur & Simranjeet Singh",
        stage: "Incubation Stage (LPU StartUp School)",
        traction: "10,000+ farmers across Punjab and Haryana",
        category: "AgriTech / Generative AI",
        lookingFor: ["Django Backend Dev", "Vernacular Content Specialist"],
        description: "Audio-first voice bot that diagnoses plant diseases from photos and speaks back in Punjabi, Hindi, and Haryanvi dialects."
      }
    ],
    mentors: [
      {
        id: "mentor-1",
        name: "Rajesh Vashisht",
        role: "Angel Investor & Ex-VP Engineering, OYO",
        expertise: "Product Scaling, Tech Architecture, Fundraising",
        availability: "Wednesdays 4 PM - 6 PM",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"
      },
      {
        id: "mentor-2",
        name: "Dr. Neha Mittal",
        role: "Head of Incubation & Patent Specialist",
        expertise: "IPR, Government Grants (NIDHI-PRAYAS, BIRAC), Pitch Strategy",
        availability: "Mon & Fri 3 PM - 5 PM",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
      }
    ],
    grants: [
      {
        title: "NIDHI PRAYAS Grant",
        body: "Department of Science and Technology, Govt. of India",
        amount: "Up to ₹10,00,000 (100% Equity Free)",
        deadline: "Next Cohort: 15th October 2026",
        eligibility: "Hardware/DeepTech prototyping stage"
      },
      {
        title: "LPU Student Innovation Fund",
        body: "Campus Incubation & Innovation Centre",
        amount: "₹2,00,000 - ₹5,00,000 Seed",
        deadline: "Rolling Admissions (Reviewed monthly)",
        eligibility: "Current undergraduate & postgraduate students"
      }
    ]
  },

  // 4. DIGITAL LIBRARY WITH MULTILINGUAL TRANSLATION DATA
  library: {
    languages: [
      { code: "en", name: "English", flag: "🇬🇧" },
      { code: "hi", name: "हिन्दी (Hindi)", flag: "🇮🇳" },
      { code: "pa", name: "ਪੰਜਾਬੀ (Punjabi)", flag: "🇮🇳" },
      { code: "ta", name: "தமிழ் (Tamil)", flag: "🇮🇳" },
      { code: "te", name: "తెలుగు (Telugu)", flag: "🇮🇳" },
      { code: "es", name: "Español (Spanish)", flag: "🇪🇸" },
      { code: "fr", name: "Français (French)", flag: "🇫🇷" },
      { code: "de", name: "Deutsch (German)", flag: "🇩🇪" },
      { code: "ja", name: "日本語 (Japanese)", flag: "🇯🇵" },
      { code: "ar", name: "العربية (Arabic)", flag: "🇸🇦" }
    ],
    books: [
      {
        id: "book-1",
        title: "Introduction to Algorithms (CLRS)",
        author: "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein",
        category: "Computer Science",
        coverImage: "https://images.unsplash.com/photo-1532012164546-f432f2e3777f?w=350&auto=format&fit=crop&q=80",
        rating: 4.9,
        pages: 1312,
        shelfLocation: "Block 34, Central Library, Shelf CS-104",
        status: "Available (Digital + 12 Physical Copies)",
        translations: {
          en: {
            summary: "The definitive reference manual and textbook on modern computer algorithms. It covers a broad spectrum of algorithms in depth, making their design and analysis accessible to all levels of readers.",
            keyTakeaways: [
              "Master Big-O, Big-Omega, and Big-Theta asymptotic analysis notation.",
              "Deep dive into divide-and-conquer recurrences with the Master Theorem.",
              "Understand dynamic programming via overlapping subproblems and optimal substructure.",
              "Graph exploration with Breadth-First and Depth-First search, Bellman-Ford, and Dijkstra."
            ],
            chapterExcerpt: "Chapter 1: The Role of Algorithms in Computing. What are algorithms? Why is the study of algorithms worthwhile? What is the role of algorithms relative to other technologies used in computers? An algorithm is any well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output. An algorithm is thus a sequence of computational steps that transform the input into the output."
          },
          hi: {
            summary: "आधुनिक कंप्यूटर एल्गोरिदम पर सबसे प्रतिष्ठित संदर्भ पुस्तक और पाठ्यपुस्तक। यह एल्गोरिदम के व्यापक स्पेक्ट्रम को गहराई से कवर करता है, जिससे उनका डिजाइन और विश्लेषण पाठकों के सभी स्तरों के लिए सुलभ हो जाता है।",
            keyTakeaways: [
              "Big-O, Big-Omega और Big-Theta एसिम्प्टोटिक विश्लेषण संकेतन में महारत हासिल करें।",
              "मास्टर प्रमेय के साथ डिवाइड-एंड-कॉनकर रिकरेंस का गहन अध्ययन करें।",
              "ओवरलैपिंग उप-समस्याओं और इष्टतम उप-संरचना के माध्यम से डायनामिक प्रोग्रामिंग को समझें।",
              "ब्रेड्थ-फर्स्ट और डेप्थ-फर्स्ट सर्च, बेलमैन-फोर्ड और डिजक्स्ट्रा के साथ ग्राफ एल्गोरिदम।"
            ],
            chapterExcerpt: "अध्याय 1: कंप्यूटिंग में एल्गोरिदम की भूमिका। एल्गोरिदम क्या हैं? एल्गोरिदम का अध्ययन सार्थक क्यों है? एक एल्गोरिदम कोई भी अच्छी तरह से परिभाषित कम्प्यूटेशनल प्रक्रिया है जो किसी मान या मानों के समूह को इनपुट के रूप में लेती है और आउटपुट के रूप में कुछ मान या मानों का समूह उत्पन्न करती है। इस प्रकार एक एल्गोरिदम कम्प्यूटेशनल चरणों का एक क्रम है जो इनपुट को आउटपुट में बदलता है।"
          },
          pa: {
            summary: "ਆਧੁਨਿਕ ਕੰਪਿਊਟਰ ਐਲਗੋਰਿਦਮ 'ਤੇ ਸਭ ਤੋਂ ਪ੍ਰਮਾਣਿਕ ਹਵਾਲਾ ਪੁਸਤਕ। ਇਹ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਗੁੰਝਲਦਾਰ ਐਲਗੋਰਿਦਮ ਡਿਜ਼ਾਈਨ ਅਤੇ ਸਮੱਸਿਆ ਹੱਲ ਕਰਨ ਦੇ ਵਿਹਾਰਕ ਤਰੀਕੇ ਸਿਖਾਉਂਦੀ ਹੈ।",
            keyTakeaways: [
              "ਐਲਗੋਰਿਦਮ ਸਮੇਂ ਅਤੇ ਸਪੇਸ ਜਟਿਲਤਾ (Big-O) ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਨਾ ਸਿੱਖੋ।",
              "ਡਾਇਨਾਮਿਕ ਪ੍ਰੋਗਰਾਮਿੰਗ ਅਤੇ ਗ੍ਰਾਫ ਥਿਊਰੀ ਦੇ ਮੁੱਖ ਸਿਧਾਂਤ ਸਮਝੋ।",
              "ਡਿਵਾਈਡ ਐਂਡ ਕਨਕਰ (Divide & Conquer) ਵਿਧੀਆਂ ਵਿੱਚ ਨਿਪੁੰਨਤਾ ਪ੍ਰਾਪਤ ਕਰੋ।"
            ],
            chapterExcerpt: "ਅਧਿਆਇ 1: ਕੰਪਿਊਟਿੰਗ ਵਿੱਚ ਐਲਗੋਰਿਦਮ ਦੀ ਭੂਮਿਕਾ। ਇੱਕ ਐਲਗੋਰਿਦਮ ਕੰਪਿਊਟੇਸ਼ਨਲ ਕਦਮਾਂ ਦਾ ਇੱਕ ਸਪਸ਼ਟ ਕ੍ਰਮ ਹੈ ਜੋ ਇਨਪੁਟ ਨੂੰ ਲਾਭਦਾਇਕ ਆਉਟਪੁੱਟ ਵਿੱਚ ਬਦਲਦਾ ਹੈ।"
          },
          ta: {
            summary: "நவீன கணினி வழிமுறைகள் (Algorithms) பற்றிய மிக முக்கியமான பாடப்புத்தகம். இது சிக்கலான கணிப்பீட்டு முறைகளை ஆழமாகவும் தெளிவாகவும் விளக்குகிறது.",
            keyTakeaways: [
              "Big-O அசிம்ப்டோடிக் குறியீட்டை முழுமையாகப் புரிந்து கொள்ளுங்கள்.",
              "டைனமிக் புரோகிராமிங் மற்றும் வரைபட வழிமுறைகளைக் கற்றுக்கொள்ளுங்கள்.",
              "நேரம் மற்றும் நினைவக செயல்திறனை மேம்படுத்துங்கள்."
            ],
            chapterExcerpt: "அத்தியாயம் 1: கணினி அறிவியலில் வழிமுறைகளின் பங்கு. ஒரு வழிமுறை என்பது கொடுக்கப்பட்ட உள்ளீட்டை (Input) விரும்பிய வெளியீடாக (Output) மாற்றும் கணக்கீட்டு படிநிலைகளின் வரிசையாகும்."
          },
          te: {
            summary: "కంప్యూటర్ అల్గోరిథమ్‌లపై అత్యంత ప్రామాణికమైన ప్రామాణిక గ్రంథం. సంక్లిష్ట సమస్యలను సమర్థవంతంగా పరిష్కరించడానికి ఇది విద్యార్థులకు మార్గనిర్దేశం చేస్తుంది.",
            keyTakeaways: [
              "Big-O సమయ సంక్లిష్టత విశ్లేషణను నేర్చుకోండి.",
              "డైనమిక్ ప్రోగ్రామింగ్ మరియు గ్రాఫ్ అల్గోరిథమ్‌లను ప్రావీణ్యం చేసుకోండి.",
              "సమర్థవంతమైన డేటా స్ట్రక్చర్స్ రూపకల్పన చేయండి."
            ],
            chapterExcerpt: "అధ్యాయం 1: కంప్యూటింగ్‌లో అల్గోరిథమ్‌ల పాత్ర. అల్గోరిథం అనేది ఇన్‌పుట్‌ను తీసుకొని క్రమబద్ధమైన గణన దశల ద్వారా అవసరమైన అవుట్‌పుట్‌ను ఉత్పత్తి చేసే ఒక క్రమ ప్రక్రియ."
          },
          es: {
            summary: "El manual de referencia definitivo y libro de texto sobre algoritmos informáticos modernos. Cubre un amplio espectro de algoritmos en profundidad, haciendo que su diseño y análisis sean accesibles para todos los niveles de lectores.",
            keyTakeaways: [
              "Domine la notación de análisis asintótico Big-O, Big-Omega y Big-Theta.",
              "Profundice en las recurrencias de divide y vencerás con el Teorema Maestro.",
              "Comprenda la programación dinámica a través de subproblemas superpuestos.",
              "Exploración de grafos con búsqueda en anchura (BFS) y profundidad (DFS)."
            ],
            chapterExcerpt: "Capítulo 1: El papel de los algoritmos en la computación. ¿Qué son los algoritmos? ¿Por qué vale la pena estudiarlos? Un algoritmo es cualquier procedimiento computacional bien definido que toma algún valor, o conjunto de valores, como entrada y produce algún valor, o conjunto de valores, como salida."
          },
          fr: {
            summary: "L'ouvrage de référence absolu et manuel sur les algorithmes informatiques modernes. Il couvre un large éventail d'algorithmes en profondeur avec une rigueur mathématique inégalée.",
            keyTakeaways: [
              "Maîtrisez la notation asymptotique Grand O.",
              "Explorez les récurrences de type diviser pour régner.",
              "Comprenez la programmation dynamique et la théorie des graphes."
            ],
            chapterExcerpt: "Chapitre 1 : Le rôle des algorithmes en informatique. Un algorithme est une suite ordonnée d'opérations élémentaires permettant d'obtenir un résultat à partir d'un ensemble de données d'entrée."
          },
          de: {
            summary: "Das Standard-Referenzwerk und Lehrbuch über moderne Computeralgorithmen. Es deckt ein breites Spektrum an Algorithmen mathematisch fundiert und verständlich ab.",
            keyTakeaways: [
              "Beherrschung der asymptotischen Laufzeitanalyse (Landau-Symbole / O-Notation).",
              "Verständnis von Teile-und-Herrsche-Verfahren und Dynamischer Programmierung.",
              "Graphentraversierung und kürzeste Wege mit Dijkstra und Bellman-Ford."
            ],
            chapterExcerpt: "Kapitel 1: Die Rolle von Algorithmen in der Informatik. Ein Algorithmus ist ein wohlüberlegtes Rechenverfahren, das Eingabewerte in Ausgabewerte transformiert."
          },
          ja: {
            summary: "アルゴリズム設計と解析に関する世界最高峰の決定版教科書。基礎から高度な計算理論までを網羅。",
            keyTakeaways: [
              "計算量理論（O記法、時間と空間のトレードオフ）の完全習得。",
              "分割統治法と動的計画法（DP）による最適化アルゴリズムの実装。",
              "グラフ探索法（幅優先探索、深さ優先探索、最短経路問題）。"
            ],
            chapterExcerpt: "第1章：計算におけるアルゴリズムの役割。アルゴリズムとは、何らかの値または値の集合を入力として受け取り、出力として何らかの値を生成する明確な計算手順である。"
          },
          ar: {
            summary: "المرجع الشامل والكتاب التعليمي الأهم في خوارزميات الحاسوب الحديثة وتصميمها وتحليل تعقيداتها الحسابية.",
            keyTakeaways: [
              "إتقان تحليل التعقيد الزمني والمكاني باستخدام تعبيرات Big-O.",
              "فهم تقنيات البرمجة الديناميكية وتقسيم المشكلات وقهرها.",
              "خوارزميات الرسوم البيانية وأقصر المسارات باستخدام دكسترا."
            ],
            chapterExcerpt: "الفصل الأول: دور الخوارزميات في الحوسبة. الخوارزمية هي أي إجراء حسابي محدد جيداً يأخذ قيمة كمدخلات وينتج قيماً كمخرجات عبر خطوات متسلسلة."
          }
        }
      },
      {
        id: "book-2",
        title: "The Lean Startup",
        author: "Eric Ries",
        category: "Entrepreneurship & Startups",
        coverImage: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=350&auto=format&fit=crop&q=80",
        rating: 4.8,
        pages: 336,
        shelfLocation: "Block 14, Management Library, Shelf EN-22",
        status: "Available (Digital + 8 Physical Copies)",
        translations: {
          en: {
            summary: "Most startups fail. But many of those failures are preventable. The Lean Startup is a new approach being adopted across the globe to build companies and launch new products faster and with maximum capital efficiency.",
            keyTakeaways: [
              "Build-Measure-Learn feedback loop is the core driver of startup progress.",
              "Create a Minimum Viable Product (MVP) to test foundational assumptions immediately.",
              "Pivot or Persevere: Make data-backed strategic decisions instead of relying on vanity metrics.",
              "Validated Learning over traditional forecasts and lengthy business plans."
            ],
            chapterExcerpt: "Stop wasting people's time. We must learn what customers really want, not what they say they want or what we think they should want. The goal of a startup is to figure out the right thing to build — the thing customers want and will pay for — as quickly as humanly possible."
          },
          hi: {
            summary: "अधिकांश स्टार्टअप विफल हो जाते हैं। लेकिन इनमें से कई विफलताएं रोकी जा सकती हैं। लीन स्टार्टअप एक नया दृष्टिकोण है जिसे दुनिया भर में कंपनियों का निर्माण करने और न्यूनतम लागत में उत्पादों को लॉन्च करने के लिए अपनाया जा रहा है।",
            keyTakeaways: [
              "बिल्ड-मेजर-लर्न (निर्माण-मापन-सीख) फीडबैक लूप स्टार्टअप प्रगति का मुख्य इंजन है।",
              "मौलिक मान्यताओं का तुरंत परीक्षण करने के लिए न्यूनतम व्यवहार्य उत्पाद (MVP) बनाएं।",
              "पिवट या डटे रहना: निरर्थक मेट्रिक्स के बजाय वास्तविक डेटा-समर्थित रणनीतिक निर्णय लें।",
              "पारंपरिक व्यावसायिक योजनाओं के बजाय मान्य अधिगम (Validated Learning) पर ध्यान केंद्रित करें।"
            ],
            chapterExcerpt: "ग्राहकों को वास्तव में क्या चाहिए, यह जानना ही किसी स्टार्टअप का प्राथमिक लक्ष्य है। हमें यह परीक्षण करना होगा कि ग्राहक वास्तव में क्या उपयोग करते हैं और किसके लिए भुगतान करेंगे।"
          },
          pa: {
            summary: "ਸਟਾਰਟਅੱਪ ਸਫ਼ਲਤਾ ਲਈ ਵਿਹਾਰਕ ਮਾਰਗਦਰਸ਼ਕ। ਇਹ ਕਿਤਾਬ ਦੱਸਦੀ ਹੈ ਕਿ ਘੱਟ ਸਰੋਤਾਂ ਨਾਲ ਇੱਕ ਸਫ਼ਲ ਵਪਾਰ ਕਿਵੇਂ ਖੜ੍ਹਾ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।",
            keyTakeaways: [
              "ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ MVP (Minimum Viable Product) ਬਣਾਓ।",
              "ਗਾਹਕਾਂ ਦੇ ਫੀਡਬੈਕ ਰਾਹੀਂ ਉਤਪਾਦ ਵਿੱਚ ਸੁਧਾਰ ਲਗਾਤਾਰ ਕਰਦੇ ਰਹੋ।",
              "ਸਮੇਂ ਸਿਰ ਸਹੀ ਰਣਨੀਤਕ ਬਦਲਾਅ (Pivot) ਕਰਨ ਦਾ ਹੌਂਸਲਾ ਰੱਖੋ।"
            ],
            chapterExcerpt: "ਲੋਕਾਂ ਦਾ ਸਮਾਂ ਬਰਬਾਦ ਨਾ ਕਰੋ। ਸਾਨੂੰ ਇਹ ਸਿੱਖਣਾ ਚਾਹੀਦਾ ਹੈ ਕਿ ਗਾਹਕ ਅਸਲ ਵਿੱਚ ਕੀ ਚਾਹੁੰਦੇ ਹਨ ਅਤੇ ਉਹ ਕਿਸ ਚੀਜ਼ ਲਈ ਪੈਸੇ ਦੇਣ ਲਈ ਤਿਆਰ ਹਨ।"
          },
          ta: {
            summary: "தொழில்முனைவோருக்கான நவீன கையேடு. குறைந்த செலவில் யோசனைகளை பரிசோதித்து வெற்றிகரமான வணிகமாக மாற்றுவது எப்படி என்பதை விளக்குகிறது.",
            keyTakeaways: [
              "உருவாக்கு-அளவிடு-கற்றுக்கொள் (Build-Measure-Learn) சுழற்சியைப் பின்பற்றுங்கள்.",
              "குறைந்தபட்ச சாத்தியமான தயாரிப்பை (MVP) விரைவாக அறிமுகப்படுத்துங்கள்.",
              "வாடிக்கையாளர்களின் உண்மையான தேவைகளை அறிந்து முன்னேறுங்கள்."
            ],
            chapterExcerpt: "ஸ்டார்ட்அப்பின் முக்கிய குறிக்கோள், வாடிக்கையாளர்கள் உண்மையில் விரும்பும் மற்றும் பணம் செலுத்தத் தயாராக இருக்கும் தயாரிப்பை மிக விரைவாகக் கண்டறிவதே ஆகும்."
          },
          te: {
            summary: "స్టార్టప్‌లను విజయవంతంగా నిర్మించడానికి ప్రామాణిక గైడ్. పరిమిత వనరులతో మార్కెట్ డిమాండ్‌ను ఎలా అంచనా వేయాలో వివరిస్తుంది.",
            keyTakeaways: [
              "కనిష్ట ఆచరణీయ ఉత్పత్తి (MVP) తో ప్రారంభించండి.",
              "వినియోగదారుల అభిప్రాయాన్ని కొలవండి మరియు నేర్చుకోండి.",
              "సరైన సమయంలో వ్యాపార వ్యూహాన్ని మార్చుకోండి (Pivot)."
            ],
            chapterExcerpt: "ప్రజల సమయాన్ని వృధా చేయవద్దు. వినియోగదారులు నిజంగా ఏమి కోరుకుంటున్నారో అర్థం చేసుకోవడమే స్టార్టప్ విజయం యొక్క మూలరహస్యం."
          },
          es: {
            summary: "La mayoría de las startups fracasan, pero muchos de esos fracasos son evitables. El método Lean Startup enseña a las empresas a ser más ágiles e innovadoras.",
            keyTakeaways: [
              "Bucle de retroalimentación Construir-Medir-Aprender.",
              "Creación rápida del Producto Mínimo Viable (MVP).",
              "Pivotar o perseverar con base en métricas reales de tracción."
            ],
            chapterExcerpt: "El objetivo de una startup es descubrir qué construir —lo que los clientes realmente quieren y por lo que pagarán— lo más rápido posible."
          },
          fr: {
            summary: "Une méthodologie révolutionnaire pour lancer des innovations, réduire les gaspillages et valider ses hypothèses de marché à grande vitesse.",
            keyTakeaways: [
              "La boucle Créer-Mesurer-Apprendre.",
              "Le Produit Minimum Viable (MVP) comme outil d'expérimentation.",
              "L'apprentissage validé plutôt que les prévisions illusoires."
            ],
            chapterExcerpt: "Cessez de perdre du temps. L'objectif d'une startup est de découvrir ce qu'il faut construire au plus vite."
          },
          de: {
            summary: "Ein moderner Ansatz für Unternehmensgründer, um mit minimalem Risiko und maximalem Lerntempo marktfähige Produkte zu erschaffen.",
            keyTakeaways: [
              "Bauen-Messen-Lernen Feedback-Zyklus.",
              "Schneller Launch eines Minimum Viable Products (MVP).",
              "Fundiertes Pivotieren bei veränderten Marktbedingungen."
            ],
            chapterExcerpt: "Wir müssen lernen, was Kunden wirklich wollen, nicht was sie sagen oder was wir glauben, dass sie wollen sollten."
          },
          ja: {
            summary: "無駄のない起業手法（リーン・スタートアップ）。世界中のイノベーターが実践する、不確実性の高い現代ビジネスの教科書。",
            keyTakeaways: [
              "「構築-計測-学習」ループの高速回転。",
              "実用最小限の製品（MVP）による顧客仮説検証。",
              "ピボット（方向転換）か現状維持かの定量的意思決定。"
            ],
            chapterExcerpt: "スタートアップの目的は、顧客が真に望み、対価を支払うものを、人間ができる限り素早く解き明かすことにある。"
          },
          ar: {
            summary: "المنهجية الرائدة عالمياً لبناء الشركات الناشئة وإطلاق المنتجات المبتكرة بأقل قدر من الهدر وأقصى كفاءة استثمارية.",
            keyTakeaways: [
              "حلقة التغذية الراجعة (ابنِ - قِس - تعلّم).",
              "إطلاق المنتج الأولي القابل للتطبيق (MVP) لاختبار الفرضيات فوراً.",
              "التحول الاستراتيجي أو المثابرة بناءً على مؤشرات حقيقية."
            ],
            chapterExcerpt: "هدف الشركة الناشئة هو اكتشاف الشيء الصحيح الذي يجب بناؤه بأسرع وقت وبأقل تكلفة ممكنة."
          }
        }
      },
      {
        id: "book-3",
        title: "Designing Data-Intensive Applications",
        author: "Martin Kleppmann",
        category: "Software Engineering & Cloud",
        coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=350&auto=format&fit=crop&q=80",
        rating: 4.95,
        pages: 616,
        shelfLocation: "Block 34, Central Library, Shelf CS-312",
        status: "Available (Digital + 15 Physical Copies)",
        translations: {
          en: {
            summary: "The definitive guide to understanding the architectures of distributed systems, databases, caches, and streaming pipelines. Essential for high-tier placement interviews and enterprise engineering.",
            keyTakeaways: [
              "Reliability, Scalability, and Maintainability as primary architectural pillars.",
              "Deep understanding of Storage Engines: LSM-Trees vs B-Trees.",
              "Replication strategies, leader election, and distributed consensus (Raft, Paxos).",
              "Batch processing with MapReduce vs Stream processing with Apache Kafka."
            ],
            chapterExcerpt: "Data is at the center of many challenges in system design today. Difficult issues need to be figured out, such as scalability, consistency, reliability, efficiency, and maintainability. In this book, we will dig beneath the buzzwords and inspect the underlying trade-offs that make software systems stand the test of time."
          },
          hi: {
            summary: "वितरित प्रणालियों, डेटाबेस, कैश और स्ट्रीमिंग पाइपलाइनों की वास्तुकला को समझने के लिए सबसे प्रमुख मार्गदर्शिका। उच्च-स्तरीय प्लेसमेंट साक्षात्कार और सॉफ़्टवेयर इंजीनियरिंग के लिए आवश्यक।",
            keyTakeaways: [
              "विश्वसनीयता, मापनीयता और रखरखाव प्राथमिक वास्तुशिल्प स्तंभों के रूप में।",
              "स्टोरेज इंजन की गहरी समझ: LSM-ट्री बनाम B-ट्री।",
              "प्रतिकृति रणनीतियाँ, लीडर चुनाव और वितरित सर्वसम्मति (Raft, Paxos)।",
              "अपाचे काफ्का के साथ स्ट्रीम प्रोसेसिंग और रीयल-टाइम डेटा विश्लेषण।"
            ],
            chapterExcerpt: "आज सिस्टम डिज़ाइन की कई चुनौतियों के केंद्र में डेटा है। मापनीयता, संगति, विश्वसनीयता और दक्षता जैसे जटिल मुद्दों का समाधान निकालना आवश्यक है।"
          },
          pa: {
            summary: "ਵੱਡੇ ਪੈਮਾਨੇ ਦੇ ਡੇਟਾਬੇਸ ਅਤੇ ਡਿਸਟ੍ਰੀਬਿਊਟਡ ਸਿਸਟਮਜ਼ ਨੂੰ ਸਮਝਣ ਲਈ ਸਰਵੋਤਮ ਕਿਤਾਬ।",
            keyTakeaways: [
              "ਸਕੇਲੇਬਲ ਅਤੇ ਭਰੋਸੇਮੰਦ ਕਲਾਉਡ ਆਰਕੀਟੈਕਚਰ ਤਿਆਰ ਕਰੋ।",
              "LSM-ਟ੍ਰੀ ਅਤੇ B-ਟ੍ਰੀ ਸਟੋਰੇਜ ਇੰਜਣਾਂ ਦਾ ਅੰਤਰ ਸਮਝੋ।",
              "Apache Kafka ਨਾਲ ਰੀਅਲ-ਟਾਈਮ ਸਟ੍ਰੀਮਿੰਗ ਸਿੱਖੋ।"
            ],
            chapterExcerpt: "ਆਧੁਨਿਕ ਸਾਫਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਵਿੱਚ ਡੇਟਾ ਦੀ ਸੰਭਾਲ ਅਤੇ ਸਕੇਲੇਬਿਲਟੀ ਸਭ ਤੋਂ ਵੱਡੀ ਚੁਣੌਤੀ ਹੈ।"
          },
          ta: {
            summary: "பெரிய அளவிலான விநியோகிக்கப்பட்ட கணினி அமைப்புகள் (Distributed Systems) மற்றும் தரவுத்தளங்களை வடிவமைப்பதற்கான சிறந்த வழிகாட்டி.",
            keyTakeaways: [
              "அளவிடக்கூடிய (Scalable) மற்றும் நம்பகமான மென்பொருளை உருவாக்குதல்.",
              "LSM-Trees மற்றும் B-Trees இடையேயான வேறுபாடுகள்.",
              "நிகழ்நேர தரவு செயலாக்கம் (Apache Kafka & Streaming)."
            ],
            chapterExcerpt: "நவீன மென்பொருள் வடிவமைப்பில் தரவு மேலாண்மை மற்றும் அளவிடுதல் மிகவும் முக்கியமான அம்சங்களாகும்."
          },
          te: {
            summary: "పంపిణీ వ్యవస్థలు (Distributed Systems) మరియు డేటాబేస్ ఆర్కిటెక్చర్లను అర్థం చేసుకోవడానికి అత్యుత్తమ గైడ్.",
            keyTakeaways: [
              "విశ్వసనీయ మరియు స్కేలబుల్ వ్యవస్థలను రూపొందించండి.",
              "నిల్వ ఇంజిన్ల నిర్మాణం (LSM-Trees vs B-Trees).",
              "రియల్-టైమ్ స్ట్రీమింగ్ పైప్‌లైన్లు మరియు కాఫ్కా."
            ],
            chapterExcerpt: "సిస్టమ్ డిజైన్‌లో డేటా నిర్వహణ మరియు స్కేలబిలిటీ కీలక పాత్ర పోషిస్తాయి."
          },
          es: {
            summary: "La guía definitiva para comprender arquitecturas de sistemas distribuidos, bases de datos y streaming en tiempo real.",
            keyTakeaways: [
              "Fiabilidad, escalabilidad y mantenibilidad como pilares fundamentales.",
              "Motores de almacenamiento: LSM-Trees vs B-Trees.",
              "Consenso distribuido (Raft, Paxos) y procesamiento de eventos."
            ],
            chapterExcerpt: "El dato está en el centro de los mayores desafíos del diseño de sistemas modernos."
          },
          fr: {
            summary: "Le guide incontournable pour concevoir des architectures distribuées robustes, performantes et évolutives.",
            keyTakeaways: [
              "Fiabilité, passage à l'échelle et maintenabilité.",
              "Comparaison approfondie des moteurs de stockage.",
              "Cohérence distribuée et réplication."
            ],
            chapterExcerpt: "La gestion des données est au cœur de tous les défis de conception logicielle moderne."
          },
          de: {
            summary: "Das Standardwerk für verteilte Systeme, moderne Datenbanken und skalierbare Datenverarbeitung.",
            keyTakeaways: [
              "Zuverlässigkeit, Skalierbarkeit und Wartbarkeit.",
              "Speicher-Engines: B-Bäume vs. Log-Structured Merge-Trees.",
              "Verteilter Konsens und Ereignis-Streaming."
            ],
            chapterExcerpt: "Daten stehen im Mittelpunkt fast jeder Herausforderung moderner IT-Systemarchitekturen."
          },
          ja: {
            summary: "データ指向アプリケーションデザインの金字塔。大規模分散システム、ストレージエンジン、整合性モデルを徹底解説。",
            keyTakeaways: [
              "信頼性・スケーラビリティ・保守性の3大原則。",
              "ストレージエンジンの内部構造（LSMツリー対Bツリー）。",
              "分散コンセンサス（Paxos, Raft）とストリーム処理。"
            ],
            chapterExcerpt: "現代のシステム設計における課題の中心には常にデータが存在する。トレードオフを理解することが極めて重要である。"
          },
          ar: {
            summary: "الدليل الشامل لتصميم وبناء الأنظمة الموزعة وقواعد البيانات الضخمة ومعالجة تدفقات البيانات اللحظية.",
            keyTakeaways: [
              "الموثوقية وقابلية التوسع وقابلية الصيانة كأركان أساسية للنظام.",
              "محركات التخزين وقواعد البيانات الموزعة.",
              "معالجة البيانات في الوقت الحقيقي عبر تدفقات الأحداث."
            ],
            chapterExcerpt: "البيانات هي جوهر التحديات المعقدة في هندسة البرمجيات الحديثة وتوسيع نطاق الأنظمة."
          }
        }
      },
      {
        id: "book-4",
        title: "Deep Learning",
        author: "Ian Goodfellow, Yoshua Bengio, Aaron Courville",
        category: "Artificial Intelligence & ML",
        coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=350&auto=format&fit=crop&q=80",
        rating: 4.93,
        pages: 800,
        shelfLocation: "Block 34, Central Library, Shelf AI-201",
        status: "Available (Digital + 10 Physical Copies)",
        translations: {
          en: {
            summary: "Written by three pioneering experts in the field, this is the definitive textbook on deep learning. It provides mathematical and conceptual background in linear algebra, probability, machine learning, and deep neural architectures.",
            keyTakeaways: [
              "Master Feedforward Networks, Convolutional Networks (CNNs), and Sequence Models (RNNs/Transformers).",
              "Understand gradient-based optimization algorithms (Adam, RMSProp, Backpropagation).",
              "Deep exploration of Autoencoders, Generative Adversarial Networks (GANs), and representation learning."
            ],
            chapterExcerpt: "Deep learning is a specific kind of machine learning that achieves great power and flexibility by learning to represent the world as a nested hierarchy of concepts, with each concept defined in relation to simpler concepts, and more abstract representations computed in terms of the less abstract ones."
          },
          hi: {
            summary: "डीप लर्निंग के क्षेत्र में तीन प्रमुख विशेषज्ञों द्वारा लिखित यह सबसे प्रामाणिक पाठ्यपुस्तक है। यह रैखिक बीजगणित, संभाव्यता और गहरे तंत्रिका नेटवर्क का व्यापक गणितीय और वैचारिक ज्ञान प्रदान करती है।",
            keyTakeaways: [
              "फीडफॉरवर्ड नेटवर्क, कन्वोल्यूशनल नेटवर्क (CNNs) और रीकरेंट नेटवर्क (RNNs) में महारत हासिल करें।",
              "बैकप्रोपैगैशन और ग्रेडिएंट-आधारित अनुकूलन (Adam, RMSProp) को समझें।",
              "ऑटोएन्कोडर्स और जेनरेटिव एडवरसैरियल नेटवर्क्स (GANs) का गहन अध्ययन।"
            ],
            chapterExcerpt: "डीप लर्निंग मशीन लर्निंग का एक विशिष्ट रूप है जो दुनिया को अवधारणाओं के एक पदानुक्रम के रूप में प्रस्तुत करके महान शक्ति और लचीलापन प्राप्त करता है।"
          },
          pa: {
            summary: "ਡੀਪ ਲਰਨਿੰਗ ਅਤੇ ਆਰਟੀਫੀਸ਼ੀਅਲ ਇੰਟੈਲੀਜੈਂਸ ਦੀ ਸਭ ਤੋਂ ਮਸ਼ਹੂਰ ਪੁਸਤਕ। ਨਿਊਰਲ ਨੈੱਟਵਰਕਾਂ ਦੀ ਡੂੰਘੀ ਗਣਿਤਿਕ ਸਮਝ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ।",
            keyTakeaways: [
              "ਕਨਵੋਲਿਊਸ਼ਨਲ (CNN) ਅਤੇ ਰੀਕਰੈਂਟ (RNN) ਨਿਊਰਲ ਨੈੱਟਵਰਕ ਸਿੱਖੋ।",
              "ਬੈਕਪ੍ਰੋਪੇਗੇਸ਼ਨ ਅਤੇ ਆਪਟੀਮਾਈਜ਼ੇਸ਼ਨ ਐਲਗੋਰਿਦਮਾਂ ਦੀ ਸਮਝ ਪ੍ਰਾਪਤ ਕਰੋ।"
            ],
            chapterExcerpt: "ਡੀਪ ਲਰਨਿੰਗ ਕੰਪਿਊਟਰਾਂ ਨੂੰ ਅਨੁਭਵ ਤੋਂ ਸਿੱਖਣ ਅਤੇ ਗੁੰਝਲਦਾਰ ਪੈਟਰਨਾਂ ਨੂੰ ਸਮਝਣ ਦੀ ਸ਼ਕਤੀ ਦਿੰਦੀ ਹੈ।"
          },
          ta: {
            summary: "ஆழ்ந்த கற்றல் (Deep Learning) மற்றும் செயற்கை நுண்ணறிவுக்கான முழுமையான வழிகாட்டி. நரம்பியல் நெட்வொர்க்குகளின் கோட்பாடுகளை விளக்குகிறது.",
            keyTakeaways: [
              "கன்வல்யூஷனல் மற்றும் தொடர் நரம்பியல் நெட்வொர்க்குகளைப் புரிந்து கொள்ளுங்கள்.",
              "கிரேடியன்ட் அடிப்படையிலான உகப்பாக்கம் மற்றும் பேக்-ப்ரோபகேஷன் முறைகள்."
            ],
            chapterExcerpt: "ஆழ்ந்த கற்றல் என்பது கணினிகளுக்கு அனுபவத்திலிருந்து சிக்கலான உலக அறிவைக் கற்றுக்கொள்ளும் திறனை வழங்குகிறது."
          },
          te: {
            summary: "డీప్ లెర్నింగ్ మరియు ఆర్టిఫిషియల్ ఇంటెలిజెన్స్‌పై అంతర్జాతీయంగా గుర్తింపు పొందిన ప్రామాణిక గ్రంథం.",
            keyTakeaways: [
              "న్యూరల్ నెట్‌వర్క్‌ల రూపకల్పన మరియు గణిత విశ్లేషణ.",
              "ఆప్టిమైజేషన్ టెక్నిక్స్ మరియు బ్యాక్‌ప్రొపగేషన్."
            ],
            chapterExcerpt: "డీప్ లెర్నింగ్ అనేది సంక్లిష్ట సమాచారాన్ని సులభమైన భావనలుగా విభజించి నేర్చుకునే అధునాతన సాంకేతికత."
          },
          es: {
            summary: "El texto definitivo sobre aprendizaje profundo escrito por pioneros de la IA. Cubre desde matemáticas fundamentales hasta arquitecturas neuronales modernas.",
            keyTakeaways: [
              "Redes neuronales convolucionales (CNN) y modelos recurrentes.",
              "Optimización basada en gradientes y retropropagación.",
              "Redes generativas antagónicas (GANs) y autoencoders."
            ],
            chapterExcerpt: "El aprendizaje profundo permite que los sistemas informáticos aprendan de la experiencia y comprendan el mundo en términos de una jerarquía de conceptos."
          },
          fr: {
            summary: "L'ouvrage de référence mondial sur l'apprentissage profond (Deep Learning), co-écrit par les plus grands chercheurs du domaine.",
            keyTakeaways: [
              "Réseaux de neurones convolutifs et récurrents.",
              "Algorithmes d'optimisation et descente de gradient.",
              "Modèles génératifs et apprentissage de représentations."
            ],
            chapterExcerpt: "L'apprentissage profond permet aux ordinateurs de construire des concepts complexes à partir de notions élémentaires."
          },
          de: {
            summary: "Das grundlegende Standardwerk für Deep Learning von Pionieren der künstlichen Intelligenz.",
            keyTakeaways: [
              "Faltungsnetze (CNNs) und rekurrente neuronale Netze.",
              "Gradientenabstiegsverfahren und Backpropagation.",
              "Generative Modelle und Repräsentationslernen."
            ],
            chapterExcerpt: "Deep Learning ermöglicht es Maschinen, komplexe Zusammenhänge über hierarchische Schichten zu erfassen."
          },
          ja: {
            summary: "ディープラーニング（深層学習）の基礎から応用までを第一人者が体系化した最高峰の専門書。",
            keyTakeaways: [
              "CNN、RNN、Transformerなどの最新ニューラルネットワーク構造。",
              "誤差逆伝播法（バックプロパゲーション）と最適化アルゴリズム。",
              "生成敵対的ネットワーク（GAN）と特徴量表現学習。"
            ],
            chapterExcerpt: "深層学習は、概念の階層的な表現を通じて、世界を柔軟かつ強力にモデル化する機械学習の特定の手法である。"
          },
          ar: {
            summary: "الكتاب المرجعي الرائد عالمياً في التعلم العميق والذكاء الاصطناعي والشبكات العصبية الاصطناعية المعقدة.",
            keyTakeaways: [
              "إتقان الشبكات العصبية الالتفافية (CNN) والشبكات التكرارية (RNN).",
              "خوارزميات التدرج العكسي والتحسين الرياضي للنماذج.",
              "الشبكات التوليدية التنافسية (GAN) والتعلم التمثيلي."
            ],
            chapterExcerpt: "التعلم العميق يمنح الحواسيب القدرة على تمثيل المعرفة المعقدة من خلال تسلسل هرمي للمفاهيم البسيطة."
          }
        }
      },
      {
        id: "book-5",
        title: "Clean Code: A Handbook of Agile Software Craftsmanship",
        author: "Robert C. Martin (Uncle Bob)",
        category: "Clean Code & Software Architecture",
        coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=350&auto=format&fit=crop&q=80",
        rating: 4.88,
        pages: 464,
        shelfLocation: "Block 34, Central Library, Shelf CS-108",
        status: "Available (Digital + 14 Physical Copies)",
        translations: {
          en: {
            summary: "Even bad code can function. But if code isn't clean, it can bring a development organization to its knees. Uncle Bob presents a revolutionary paradigm for writing readable, maintainable, and elegant software.",
            keyTakeaways: [
              "Meaningful names: Use intention-revealing names for variables, classes, and methods.",
              "Functions should do one thing, do it well, and do it only.",
              "The Boy Scout Rule: Always leave the codebase cleaner than you found it.",
              "Unit testing and Test-Driven Development (TDD) as the foundation of code health."
            ],
            chapterExcerpt: "Clean code reads like well-written prose. Clean code never obscures the designer's intent but rather is full of crisp abstractions and straightforward lines of control. Writing clean code is what makes you an engineering professional rather than just a coder."
          },
          hi: {
            summary: "क्लीन कोड सॉफ्टवेयर विकास की बाइबिल मानी जाती है। यह बताती है कि कैसे पठनीय, रखरखाव योग्य और बग-मुक्त कोड लिखा जाए जो समय की कसौटी पर खरा उतरे।",
            keyTakeaways: [
              "सार्थक नाम: चर, फलन और वर्गों के लिए इरादा स्पष्ट करने वाले नाम चुनें।",
              "फलन को केवल एक कार्य करना चाहिए और उसे सर्वोत्तम तरीके से करना चाहिए।",
              "बॉय स्काउट नियम: कोडबेस को हमेशा पहले से बेहतर स्थिति में छोड़ें।"
            ],
            chapterExcerpt: "साफ़-सुथरा कोड एक उत्कृष्ट गद्य की तरह पढ़ा जाता है। यह कभी भी डेवलपर के इरादे को छिपाता नहीं है बल्कि स्पष्ट अमूर्तता से भरा होता है।"
          },
          pa: {
            summary: "ਸਾਫਟਵੇਅਰ ਇੰਜੀਨੀਅਰਿੰਗ ਵਿੱਚ ਉੱਚ ਪੱਧਰੀ ਕੋਡ ਲਿਖਣ ਦਾ ਮਾਰਗਦਰਸ਼ਕ। ਕੋਡ ਨੂੰ ਪੜ੍ਹਨਯੋਗ ਅਤੇ ਆਸਾਨੀ ਨਾਲ ਬਦਲਣਯੋਗ ਬਣਾਉਣਾ ਸਿਖਾਉਂਦਾ ਹੈ।",
            keyTakeaways: [
              "ਹਮੇਸ਼ਾ ਅਰਥਪੂਰਨ ਵੇਰੀਏਬਲ ਅਤੇ ਫੰਕਸ਼ਨ ਨਾਮ ਵਰਤੋ।",
              "ਹਰ ਫੰਕਸ਼ਨ ਸਿਰਫ ਇੱਕ ਹੀ ਕੰਮ ਕਰੇ।",
              "ਕੋਡ ਨੂੰ ਸਮੇਂ-ਸਮੇਂ 'ਤੇ ਰਿਫੈਕਟਰ ਕਰਦੇ ਰਹੋ।"
            ],
            chapterExcerpt: "ਚੰਗਾ ਕੋਡ ਉਹੀ ਹੈ ਜਿਸਨੂੰ ਦੂਜਾ ਡਿਵੈਲਪਰ ਬਿਨਾਂ ਕਿਸੇ ਉਲਝਣ ਦੇ ਆਸਾਨੀ ਨਾਲ ਸਮਝ ਸਕੇ।"
          },
          ta: {
            summary: "தூய்மையான மற்றும் தரமான மென்பொருள் குறியீட்டை (Clean Code) எழுதுவதற்கான உலகப் புகழ்பெற்ற கையேடு.",
            keyTakeaways: [
              "தெளிவான மற்றும் அர்த்தமுள்ள மாறிகளின் (Variables) பெயர்களைப் பயன்படுத்துங்கள்.",
              "ஒரு செயல்பாடு (Function) ஒரே ஒரு வேலையை மட்டுமே செய்ய வேண்டும்.",
              "சோதனை சார்ந்த மென்பொருள் உருவாக்கத்தை (TDD) பின்பற்றுங்கள்."
            ],
            chapterExcerpt: "தூய்மையான குறியீடு ஒரு நல்ல நாவலைப் போல எளிதாக வாசிக்கக்கூடியதாக இருக்கும்."
          },
          te: {
            summary: "నాణ్యమైన మరియు నిర్వహించదగిన సాఫ్ట్‌వేర్ కోడ్ రాయడానికి అవసరమైన ప్రాథమిక నియమాలు.",
            keyTakeaways: [
              "స్పష్టమైన వేరియబుల్ మరియు ఫంక్షన్ పేర్లను ఎంచుకోండి.",
              "చిన్న మరియు ఒకే పని చేసే ఫంక్షన్లను రూపొందించండి.",
              "యూనిట్ టెస్టింగ్ ద్వారా కోడ్ నాణ్యతను కాపాడండి."
            ],
            chapterExcerpt: "మంచి కోడ్ ఎల్లప్పుడూ చదవడానికి సులభంగా మరియు అర్థవంతంగా ఉంటుంది."
          },
          es: {
            summary: "El manual imprescindible para todo desarrollador que aspire a la excelencia técnica. Enseña a transformar código caótico en software robusto y legible.",
            keyTakeaways: [
              "Nombres con sentido que revelen la intención exacta del código.",
              "Funciones pequeñas que realicen una única tarea.",
              "La regla del Boy Scout: deja el código más limpio de lo que lo encontraste."
            ],
            chapterExcerpt: "El código limpio se lee como una prosa bien escrita. Nunca oscurece la intención del diseñador, sino que está lleno de abstracciones nítidas."
          },
          fr: {
            summary: "L'art du code propre et durable. Ce livre est la référence absolue pour concevoir des logiciels maintenables avec fierté et rigueur.",
            keyTakeaways: [
              "Nommage explicite et règles d'or de conception logicielle.",
              "Fonctions concises à responsabilité unique.",
              "Refactorisation continue et tests unitaires automatisés."
            ],
            chapterExcerpt: "Un code propre se lit comme une prose soignée. Il ne cache pas l'intention du concepteur mais l'illumine."
          },
          de: {
            summary: "Das Handbuch für professionelle Software-Handwerkskunst. Zeigt, wie man sauberen, lesbaren und wartbaren Programmcode schreibt.",
            keyTakeaways: [
              "Aussagekräftige Bezeichner und saubere Schnittstellen.",
              "Funktionen sollten genau eine Aufgabe erfüllen (Single Responsibility).",
              "Die Pfadfinderregel: Verlasse den Code besser als du ihn vorgefunden hast."
            ],
            chapterExcerpt: "Sauberer Code liest sich wie gut geschriebene Prosa. Er ist klar strukturiert und verzichtet auf unnötige Komplexität."
          },
          ja: {
            summary: "アジャイルソフトウェア開発者必携の名著。動作するだけでなく、長期的に美しく保守しやすいコードの作法を伝授。",
            keyTakeaways: [
              "意図が明確に伝わる命名規則。",
              "単一責任の原則に従う、短く明瞭な関数設計。",
              "ボーイスカウト・ルール：コードは来た時よりも美しくして立ち去る。"
            ],
            chapterExcerpt: "美しいコードは、よく書かれた散文のように読みやすい。意図を曖昧にせず、明快な抽象化に満ちている。"
          },
          ar: {
            summary: "الدليل الشامل لكتابة شيفرات برمجية نظيفة وقابلة للصيانة والتطوير، مما يحول البرمجة إلى حرفة هندسية حقيقية.",
            keyTakeaways: [
              "التسميات ذات المعنى والوضوح التام للوظائف والمتغيرات.",
              "الدوال يجب أن تؤدي غرضاً واحداً فقط وبأعلى كفاءة.",
              "قاعدة الكشافة: اترك الكود دائماً أنظف مما وجدته عليه."
            ],
            chapterExcerpt: "الكود النظيف يُقرأ وكأنه نص أدبي مُحكم الصياغة، ولا يُخفي أبداً قصد المبرمج بل يوضحه بأبسط شكل ممكن."
          }
        }
      },
      {
        id: "book-6",
        title: "Operating System Concepts (The Dinosaur Book)",
        author: "Abraham Silberschatz, Peter B. Galvin, Greg Gagne",
        category: "Core Systems & OS",
        coverImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=350&auto=format&fit=crop&q=80",
        rating: 4.89,
        pages: 976,
        shelfLocation: "Block 34, Central Library, Shelf OS-102",
        status: "Available (Digital + 18 Physical Copies)",
        translations: {
          en: {
            summary: "Known universally as the Dinosaur Book, this is the gold-standard university textbook on operating system design, kernel architecture, process management, and virtual memory.",
            keyTakeaways: [
              "Process Management: PCB, thread concurrency, semaphores, and classic synchronization problems.",
              "Deadlock Prevention: Banker's Algorithm, resource allocation graphs, and detection strategies.",
              "Memory Management: Paging, segmentation, TLB caching, and page replacement algorithms (LRU, FIFO)."
            ],
            chapterExcerpt: "An operating system is software that acts as an intermediary between the user of a computer and the computer hardware. The purpose of an operating system is to provide an environment in which a user can execute programs in a convenient and efficient manner."
          },
          hi: {
            summary: "डायनासोर बुक के नाम से प्रसिद्ध, यह ऑपरेटिंग सिस्टम सिद्धांतों, प्रोसेस शेड्यूलिंग, मेमोरी प्रबंधन और फाइल सिस्टम पर दुनिया भर में पढ़ाई जाने वाली सर्वश्रेष्ठ पाठ्यपुस्तक है।",
            keyTakeaways: [
              "प्रोसेस प्रबंधन और थ्रेड समवर्तीता, सेमाफोर और सिंक्रीनाइज़ेशन।",
              "डेडलॉक रोकथाम: बैंकर एल्गोरिदम और संसाधन आवंटन।",
              "वर्चुअल मेमोरी: पेजिंग, सेगमेंटेशन और LRU पेज प्रतिस्थापन।"
            ],
            chapterExcerpt: "ऑपरेटिंग सिस्टम एक ऐसा सॉफ्टवेयर है जो कंप्यूटर उपयोगकर्ता और हार्डवेयर के बीच मध्यस्थ के रूप में कार्य करता है।"
          },
          pa: {
            summary: "ਓਪਰੇਟਿੰਗ ਸਿਸਟਮਾਂ ਦੇ ਮੂਲ ਸਿਧਾਂਤਾਂ 'ਤੇ ਪ੍ਰਮਾਣਿਕ ਯੂਨੀਵਰਸਿਟੀ ਪੁਸਤਕ। ਪ੍ਰੋਸੈਸ ਅਤੇ ਮੈਮੋਰੀ ਪ੍ਰਬੰਧਨ ਦੀ ਵਿਆਪਕ ਜਾਣਕਾਰੀ।",
            keyTakeaways: [
              "ਪ੍ਰੋਸੈਸ ਸ਼ਡਿਊਲਿੰਗ ਅਤੇ ਥਰਿੱਡ ਮਲਟੀਟਾਸਕਿੰਗ।",
              "ਵਰਚੁਅਲ ਮੈਮੋਰੀ ਅਤੇ ਪੇਜਿੰਗ ਤਕਨੀਕਾਂ।"
            ],
            chapterExcerpt: "ਓਪਰੇਟਿੰਗ ਸਿਸਟਮ ਕੰਪਿਊਟਰ ਹਾਰਡਵੇਅਰ ਅਤੇ ਸਾਫਟਵੇਅਰ ਵਿਚਕਾਰ ਸੰਚਾਰ ਦਾ ਪੁਲ ਹੈ।"
          },
          ta: {
            summary: "இயக்க முறைமைகள் (Operating Systems) பற்றிய உலகளாவிய பல்கலைக்கழக பாடநூல். கணினி நினைவக மேலாண்மை மற்றும் செயல்முறைகளை விளக்குகிறது.",
            keyTakeaways: [
              "செயல்முறை திட்டமிடல் (Process Scheduling) மற்றும் ஒத்திசைவு (Synchronization).",
              "மெய்நிகர் நினைவகம் (Virtual Memory) மற்றும் பேஜிங் முறைகள்."
            ],
            chapterExcerpt: "இயக்க முறைமை என்பது பயனருக்கும் கணினி வன்பொருளுக்கும் இடையிலான பாலமாக செயல்படுகிறது."
          },
          te: {
            summary: "ఆపరేటింగ్ సిస్టమ్ కాన్సెప్ట్‌లపై ప్రపంచవ్యాప్తంగా ప్రసిద్ధి చెందిన ప్రామాణిక గ్రంథం.",
            keyTakeaways: [
              "ప్రాసెస్ మేనేజ్‌మెంట్ మరియు మల్టీథ్రెడింగ్.",
              "వర్చువల్ మెమరీ మరియు డెడ్‌లాక్ నివారణ పద్ధతులు."
            ],
            chapterExcerpt: "ఆపరేటింగ్ సిస్టమ్ అనేది యూజర్ మరియు కంప్యూటర్ హార్డ్‌వేర్ మధ్య వారధిగా పనిచేసే సాఫ్ట్‌వేర్."
          },
          es: {
            summary: "El libro clásico del dinosaurio. Explica con maestría la arquitectura del núcleo del sistema operativo, procesos, hilos y memoria virtual.",
            keyTakeaways: [
              "Planificación de CPU, semáforos y exclusión mutua.",
              "Prevención y detección de interbloqueos (deadlocks).",
              "Memoria virtual paginada y reemplazo de páginas."
            ],
            chapterExcerpt: "Un sistema operativo actúa como intermediario entre el usuario de un ordenador y el hardware informático."
          },
          fr: {
            summary: "Le manuel de référence par excellence pour comprendre les systèmes d'exploitation, la gestion des threads et la mémoire virtuelle.",
            keyTakeaways: [
              "Ordonnancement des processus et mécanismes de synchronisation.",
              "Gestion des verrous mortels (interblocages / deadlocks).",
              "Mémoire virtuelle, pagination et algorithmes LRU."
            ],
            chapterExcerpt: "Le système d'exploitation fournit un environnement d'exécution pratique et efficace pour les programmes."
          },
          de: {
            summary: "Der weltweite Standard für das Verständnis moderner Betriebssysteme, Kernel-Strukturen und Speichermanagement.",
            keyTakeaways: [
              "Prozessverwaltung, Multithreading und Semaphore.",
              "Deadlock-Erkennung mit dem Bankier-Algorithmus.",
              "Virtuelle Speicherverwaltung und Paging."
            ],
            chapterExcerpt: "Ein Betriebssystem vermittelt zwischen Anwenderprogrammen und der physischen Rechnerhardware."
          },
          ja: {
            summary: "「恐竜本」として世界中で親しまれるOS論の最高峰教科書。プロセス制御、並行処理、仮想記憶を網羅。",
            keyTakeaways: [
              "プロセス同期、セマフォ、古典的並行問題。",
              "デッドロック回避と銀行家アルゴリズム。",
              "ページング、セグメンテーション、仮想メモリ管理。"
            ],
            chapterExcerpt: "オペレーティングシステムは、コンピュータのハードウェアとユーザープログラムの仲介役を果たすソフトウェアである。"
          },
          ar: {
            summary: "الكتاب المرجعي الكلاسيكي (كتاب الديناصور) في تصميم وإدارة أنظمة التشغيل، وإدارة الذاكرة الافتراضية والعمليات.",
            keyTakeaways: [
              "إدارة العمليات والخيوط المتزامنة وحل النزاعات البرمجية.",
              "تجنب الاختناقات وحالات الجمود (Deadlocks).",
              "إدارة الذاكرة الافتراضية واستبدال الصفحات (Paging)."
            ],
            chapterExcerpt: "نظام التشغيل هو البرنامج الذي يعمل كوسيط فعال بين مستخدم الحاسوب والعتاد المادي."
          }
        }
      },
      {
        id: "book-7",
        title: "The Pragmatic Programmer: Your Journey To Mastery",
        author: "David Thomas, Andrew Hunt",
        category: "Clean Code & Software Architecture",
        coverImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=350&auto=format&fit=crop&q=80",
        rating: 4.94,
        pages: 352,
        shelfLocation: "Block 34, Central Library, Shelf SE-115",
        status: "Available (Digital + 9 Physical Copies)",
        translations: {
          en: {
            summary: "One of the most influential software engineering books in history. It cuts through the increasing specialization and technicalities of modern software development to examine the core process of crafting flexible, pragmatic code.",
            keyTakeaways: [
              "DRY Principle: Don't Repeat Yourself across code, specifications, or documentation.",
              "Orthogonality: Design components that do not affect each other when modified.",
              "Tracer Bullets: Build end-to-end skeletal architectures early to validate risk."
            ],
            chapterExcerpt: "Software craftsmanship is about taking personal responsibility for your career and your code. Don't leave broken windows: fix bad designs, wrong decisions, and poor code which you see right away."
          },
          hi: {
            summary: "सॉफ्टवेयर विकास के व्यावहारिक पहलुओं पर सबसे मूल्यवान गाइड। यह इंजीनियरों को आत्मनिर्भर, उत्तरदायी और दूरदर्शी बनना सिखाती है।",
            keyTakeaways: [
              "DRY सिद्धांत: खुद को कभी न दोहराएं (Don't Repeat Yourself)।",
              "टूटी खिड़कियों का सिद्धांत: घटिया कोड और गलत निर्णयों को तुरंत सुधारें।"
            ],
            chapterExcerpt: "सॉफ्टवेयर शिल्पकार वह है जो अपने काम और अपने कोड की पूरी जिम्मेदारी खुद लेता है।"
          },
          pa: {
            summary: "ਪ੍ਰੈਗਮੈਟਿਕ ਪ੍ਰੋਗਰਾਮਰ ਬਣਨ ਦਾ ਵਿਹਾਰਕ ਸਫ਼ਰ। ਸਾਫਟਵੇਅਰ ਵਿਕਾਸ ਵਿੱਚ ਜ਼ਿੰਮੇਵਾਰੀ ਅਤੇ ਕਾਬਲੀਅਤ ਸਿਖਾਉਂਦੀ ਹੈ।",
            keyTakeaways: [
              "DRY ਸਿਧਾਂਤ ਦੀ ਪਾਲਣਾ ਕਰੋ।",
              "ਆਪਣੇ ਕੋਡ ਦੀ ਗੁਣਵੱਤਾ ਲਈ ਖੁਦ ਜ਼ਿੰਮੇਵਾਰ ਬਣੋ।"
            ],
            chapterExcerpt: "ਕਦੇ ਵੀ ਖ਼ਰਾਬ ਕੋਡ ਨੂੰ ਬਿਨਾਂ ਠੀਕ ਕੀਤੇ ਨਾ ਛੱਡੋ।"
          },
          ta: {
            summary: "மென்பொருள் பொறியியலாளர்கள் தங்களின் திறன்களை வளர்த்துக் கொள்ள உதவும் மிகச் சிறந்த வழிகாட்டி புத்தகம்.",
            keyTakeaways: [
              "DRY கொள்கை (Don't Repeat Yourself) - ஒரே குறியீட்டை மீண்டும் மீண்டும் எழுதாதீர்கள்.",
              "மென்பொருளின் தரத்திற்கு தனிப்பட்ட பொறுப்பேற்கவும்."
            ],
            chapterExcerpt: "மென்பொருள் கைவினைத்திறன் என்பது உங்கள் குறியீட்டிற்கு முழுப் பொறுப்பேற்பதாகும்."
          },
          te: {
            summary: "సాఫ్ట్‌వేర్ డెవలపర్లు నిపుణులుగా మారడానికి మార్గదర్శకత్వం చేసే అద్భుతమైన పుస్తకం.",
            keyTakeaways: [
              "DRY సూత్రం పాటించండి.",
              "సమస్యలను వెంటనే పరిష్కరించే అలవాటు చేసుకోండి."
            ],
            chapterExcerpt: "మంచి ప్రోగ్రామర్ తన కోడ్ నాణ్యతకు ఎల్లప్పుడూ బాధ్యత వహిస్తాడు."
          },
          es: {
            summary: "Una obra maestra que trasciende modas tecnológicas para enseñar la verdadera mentalidad de un artesano del software pragmático.",
            keyTakeaways: [
              "Principio DRY: No te repitas en ningún nivel del sistema.",
              "Ortogonalidad para desacoplar componentes y minimizar efectos secundarios."
            ],
            chapterExcerpt: "No dejes ventanas rotas: repara diseños deficientes en cuanto los detectes."
          },
          fr: {
            summary: "Le livre culte pour devenir un développeur accompli, autonome, efficace et respecté de ses pairs.",
            keyTakeaways: [
              "Le principe DRY (Don't Repeat Yourself).",
              "L'orthogonalité logicielle pour réduire les dépendances."
            ],
            chapterExcerpt: "L'artisanat logiciel commence par prendre l'entière responsabilité de son code."
          },
          de: {
            summary: "Der Klassiker für Software-Entwickler, die pragmatische Exzellenz und echte Meisterschaft anstreben.",
            keyTakeaways: [
              "DRY-Prinzip: Wiederhole dich nicht.",
              "Orthogonales Design zur Minimierung von Kopplungen."
            ],
            chapterExcerpt: "Lass keine zerbrochenen Fenster stehen: Behebe schlechten Code sofort."
          },
          ja: {
            summary: "達人プログラマーへの道。時代を超えてソフトウェア開発者に愛読される、エンジニアの心得と実践のバイブル。",
            keyTakeaways: [
              "DRY原則（Don't Repeat Yourself：同じ記述を繰り返すな）。",
              "直交性の確保（コンポーネントの独立性向上）。"
            ],
            chapterExcerpt: "ソフトウェア職人気質とは、自身のキャリアと自らが書くコードに全責任を負うことである。"
          },
          ar: {
            summary: "الكتاب المرجعي الملهم للمبرمجين الباحثين عن الاحتراف الحقيقي والانضباط الهندسي في بناء البرمجيات.",
            keyTakeaways: [
              "مبدأ عدم التكرار (DRY - Don't Repeat Yourself).",
              "تصميم الأنظمة المتعامدة لتقليل الاعتماديات والارتباط المباشر."
            ],
            chapterExcerpt: "لا تترك نوافذ مكسورة في شفرتك: أصلح أي عيب برمجي بمجرد اكتشافه."
          }
        }
      },
      {
        id: "book-8",
        title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow",
        author: "Aurélien Géron",
        category: "Artificial Intelligence & ML",
        coverImage: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=350&auto=format&fit=crop&q=80",
        rating: 4.96,
        pages: 856,
        shelfLocation: "Block 34, Central Library, Shelf AI-209",
        status: "Available (Digital + 11 Physical Copies)",
        translations: {
          en: {
            summary: "Through a series of practical end-to-end projects, this bestseller shows you how to use concrete tools like Scikit-Learn, Keras, and TensorFlow to build intelligent systems.",
            keyTakeaways: [
              "End-to-end ML project workflow: data ingestion, feature engineering, and model validation.",
              "Supervised algorithms: Random Forests, Gradient Boosting (XGBoost), and SVMs.",
              "Production Deep Learning with TensorFlow 2 and Keras pipelines."
            ],
            chapterExcerpt: "Machine Learning is fantastic for solving problems that either require too much work or have no known mathematical formula. You will learn to train algorithms that extract actionable insights from data."
          },
          hi: {
            summary: "मशीन लर्निंग और डीप लर्निंग का सबसे व्यावहारिक हैंड-ऑन गाइड। पायथन, साइकिट-लर्न और टेंसरफ्लो के साथ व्यावहारिक प्रोजेक्ट्स बनाना सिखाता है।",
            keyTakeaways: [
              "डेटा प्रीप्रोसेसिंग, फीचर स्केलिंग और हाइपरपैरामीटर ट्यूनिंग।",
              "रैंडम फॉरेस्ट, ग्रेडिएंट बूस्टिंग और सपोर्ट वेक्टर मशीनें।"
            ],
            chapterExcerpt: "मशीन लर्निंग उन समस्याओं को हल करने का सबसे शक्तिशाली तरीका है जिनका कोई निश्चित गणितीय सूत्र नहीं है।"
          },
          pa: {
            summary: "ਪਾਈਥਨ ਅਤੇ ਟੈਂਸਰਫਲੋ ਨਾਲ ਮਸ਼ੀਨ ਲਰਨਿੰਗ ਸਿੱਖਣ ਦਾ ਸਰਵੋਤਮ ਪ੍ਰੈਕਟੀਕਲ ਕੋਰਸ।",
            keyTakeaways: [
              "Scikit-Learn ਅਤੇ TensorFlow ਨਾਲ ਰੀਅਲ-ਵਰਲਡ ਮਾਡਲ ਬਣਾਓ।"
            ],
            chapterExcerpt: "ਮਸ਼ੀਨ ਲਰਨਿੰਗ ਡੇਟਾ ਤੋਂ ਪੈਟਰਨ ਲੱਭਣ ਦਾ ਇੱਕ ਆਧੁਨਿਕ ਤਰੀਕਾ ਹੈ।"
          },
          ta: {
            summary: "பைதான், சைக்கிட்-லேர்ன் மற்றும் டென்சர்ஃப்ளோ மூலம் நடைமுறை இயந்திர கற்றல் திட்டங்களை உருவாக்குவதற்கான முழுமையான புத்தகம்.",
            keyTakeaways: [
              "நடைமுறை இயந்திர கற்றல் பணிப்பாய்வு மற்றும் மாதிரிகளை உருவாக்குதல்."
            ],
            chapterExcerpt: "இயந்திர கற்றல் சிக்கலான தரவுகளில் உள்ள முக்கியமான தகவல்களை எளிதாக வெளிக்கொண்டுவருகிறது."
          },
          te: {
            summary: "మెషిన్ లెర్నింగ్ ప్రాక్టికల్ గైడ్. పైథాన్ మరియు టెన్సర్‌ఫ్లోతో మోడల్స్ తయారు చేయడం నేర్పిస్తుంది.",
            keyTakeaways: [
              "డేటా ప్రాసెసింగ్ మరియు మెషిన్ లెర్నింగ్ మోడల్ డెవలప్‌మెంట్."
            ],
            chapterExcerpt: "డేటా ఆధారిత సమస్యలను పరిష్కరించడానికి మెషిన్ లెర్నింగ్ ఉత్తమ సాధనం."
          },
          es: {
            summary: "Guía práctica de referencia con proyectos reales para dominar Scikit-Learn, Keras y TensorFlow en producción.",
            keyTakeaways: [
              "Pipeline completo de Machine Learning e ingeniería de características.",
              "Modelos de ensamble (Random Forest, XGBoost) y redes profundas."
            ],
            chapterExcerpt: "El Machine Learning es ideal para resolver problemas complejos a partir de datos empíricos."
          },
          fr: {
            summary: "L'ouvrage pratique indispensable pour concrétiser des projets d'intelligence artificielle avec Python et TensorFlow.",
            keyTakeaways: [
              "De la préparation des données au déploiement de modèles en production.",
              "Apprentissage supervisé, non supervisé et Deep Learning."
            ],
            chapterExcerpt: "Le Machine Learning permet de concevoir des systèmes capables d'apprendre par eux-mêmes."
          },
          de: {
            summary: "Praxisorientiertes Standardwerk für maschinelles Lernen mit modernen Python-Bibliotheken.",
            keyTakeaways: [
              "Ende-zu-Ende Machine Learning Pipelines.",
              "Klassifikation, Regression und Deep Learning mit Keras."
            ],
            chapterExcerpt: "Machine Learning ermöglicht es, aus großen Datenmengen wertvolle Vorhersagen abzuleiten."
          },
          ja: {
            summary: "実践機械学習の世界的ベストセラー。Scikit-LearnとTensorFlowを用いた実用的なAIモデル構築を徹底網羅。",
            keyTakeaways: [
              "データ前処理からハイパーパラメータ探索、モデル評価までの一貫したフロー。",
              "アンサンブル学習、サポートベクターマシン、深層学習の実装。"
            ],
            chapterExcerpt: "機械学習は、厳密な規則化が困難な現実の複雑な課題を解き明かす最強のツールである。"
          },
          ar: {
            summary: "المرجع العملي والتطبيقي الأبرز لتعلم الآلة والذكاء الاصطناعي وبناء النماذج الذكية باستخدام بايثون وتنسرفلو.",
            keyTakeaways: [
              "خطوات بناء مشاريع تعلم الآلة المتكاملة وهندسة الميزات.",
              "الشبكات العصبية العميقة والتعلم الخاضع للإشراف."
            ],
            chapterExcerpt: "تعلم الآلة هو الأسلوب الأمثل لاستخراج الأنماط التنبؤية من كميات البيانات الضخمة."
          }
        }
      },
      {
        id: "book-9",
        title: "Hacking: The Art of Exploitation",
        author: "Jon Erickson",
        category: "Cybersecurity & Networks",
        coverImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=350&auto=format&fit=crop&q=80",
        rating: 4.87,
        pages: 488,
        shelfLocation: "Block 34, Central Library, Shelf SEC-401",
        status: "Available (Digital + 7 Physical Copies)",
        translations: {
          en: {
            summary: "Hacking is the art of creative problem solving. Erickson introduces the fundamentals of C programming, assembly language, network sniffing, buffer overflows, and cryptographic exploits from a true hacker perspective.",
            keyTakeaways: [
              "Assembly & Memory Architecture: Stack frames, heap allocation, and CPU registers.",
              "Buffer Overflows: Understanding shellcode execution, NOP sleds, and memory corruption.",
              "Network Exploitation: ARP spoofing, packet injection, and cryptanalysis of WEP/WPA."
            ],
            chapterExcerpt: "Hacking is not about breaking into computers to steal data; hacking is about following the rules of the system closer than anyone else, discovering unintended clever shortcuts, and testing the outer boundaries of what is possible."
          },
          hi: {
            summary: "साइबर सुरक्षा और एथिकल हैकिंग पर सबसे प्रतिष्ठित व्यावहारिक पुस्तक। सी प्रोग्रामिंग, असेंबली, बफर ओवरफ्लो और नेटवर्क सुरक्षा की गहराई में ले जाती है।",
            keyTakeaways: [
              "मेमोरी संरचना: स्टैक, हीप और सीपीयू रजिस्टर्स।",
              "बफर ओवरफ्लो और शैलकोड इंजेक्शन तकनीक।"
            ],
            chapterExcerpt: "हैकिंग का अर्थ सिस्टम के नियमों को गहराई से समझना और रचनात्मक तरीके से सुरक्षा खामियों को खोजना है।"
          },
          pa: {
            summary: "ਸਾਈਬਰ ਸੁਰੱਖਿਆ ਅਤੇ ਨੈੱਟਵਰਕ ਹੈਕਿੰਗ ਦੀਆਂ ਤਕਨੀਕਾਂ ਸਮਝਾਉਣ ਵਾਲੀ ਕਿਤਾਬ।",
            keyTakeaways: [
              "ਕੰਪਿਊਟਰ ਮੈਮੋਰੀ ਅਤੇ ਨੈੱਟਵਰਕ ਪ੍ਰੋਟੋਕੋਲ ਸੁਰੱਖਿਆ ਸਿੱਖੋ।"
            ],
            chapterExcerpt: "ਹੈਕਿੰਗ ਅਸਲ ਵਿੱਚ ਰਚਨਾਤਮਕ ਸਮੱਸਿਆ-ਹੱਲ ਕਰਨ ਦੀ ਇੱਕ ਕਲਾ ਹੈ।"
          },
          ta: {
            summary: "சைபர் பாதுகாப்பு மற்றும் எத்திக்கல் ஹேக்கிங் பற்றிய சிறந்த தொழில்நுட்ப வழிகாட்டி.",
            keyTakeaways: [
              "நினைவக கட்டமைப்பு (Memory Architecture) மற்றும் நெட்வொர்க் பாதுகாப்பு."
            ],
            chapterExcerpt: "ஹேக்கிங் என்பது கணினி அமைப்புகளை ஆழமாகப் புரிந்து கொண்டு அவற்றின் பாதுகாப்பை உறுதி செய்வதாகும்."
          },
          te: {
            summary: "సైబర్ సెక్యూరిటీ మరియు ఎథికల్ హ్యాకింగ్ కాన్సెప్ట్‌లను వివరంగా వివరించే ప్రామాణిక పుస్తకం.",
            keyTakeaways: [
              "సిస్టమ్ మెమరీ మరియు నెట్‌వర్క్ భద్రతా విధానాలు."
            ],
            chapterExcerpt: "హ్యాకింగ్ అంటే సాంకేతిక పరిజ్ఞానంతో సరిహద్దులను అర్థం చేసుకోవడం."
          },
          es: {
            summary: "El arte de la explotación informática desde dentro. Enseña programación en C, ensamblador, desbordamientos de búfer y seguridad de redes.",
            keyTakeaways: [
              "Arquitectura de memoria, pila (stack), montón (heap) y registros del microprocesador.",
              "Ejecución de shellcodes y técnicas de ataque y defensa en redes."
            ],
            chapterExcerpt: "El hacking consiste en comprender las reglas de la máquina con tanta precisión que puedas doblarlas a tu voluntad."
          },
          fr: {
            summary: "L'art noble de l'exploitation de failles informatiques. Une plongée sans filtre dans le code assembleur, le C et la cybersécurité.",
            keyTakeaways: [
              "Dépassements de tampon (buffer overflows) et injections de shellcode.",
              "Analyse de trafic réseau et cryptanalyse pratique."
            ],
            chapterExcerpt: "Le hacking est avant tout une démarche de curiosité intellectuelle et de résolution créative de problèmes."
          },
          de: {
            summary: "Das Kultbuch über Sicherheitsanalysen, Reverse Engineering und Netzwerk-Exploits.",
            keyTakeaways: [
              "Speicherorganisation, Assembler und Pufferüberläufe.",
              "Netzwerkanalyse und kryptografische Schwachstellen."
            ],
            chapterExcerpt: "Hacking bedeutet, die Systemgrenzen tiefer zu erforschen als der Erbauer selbst."
          },
          ja: {
            summary: "ハッキングの芸術とエクスプロイト手法。C言語、アセンブリ、メモリ破壊攻撃、ネットワーク脆弱性を実証的に解説。",
            keyTakeaways: [
              "スタックとヒープのメモリ構造、CPUレジスタ。",
              "バッファオーバーフロー攻撃とシェルコードの実行原理。"
            ],
            chapterExcerpt: "ハッキングとは不正侵入ではなく、システムの仕組みを極限まで理解し、創造的な解を見出す探求である。"
          },
          ar: {
            summary: "فن استغلال الثغرات البرمجية والأمن السيبراني. يغطي لغة التجميع والسي والفيضان في الذاكرة وأمن الشبكات.",
            keyTakeaways: [
              "هندسة الذاكرة والمكدس وسجلات المعالج المركزي.",
              "هجمات تجاوز سعة المخزن المؤقت وتحليل حزم الشبكة."
            ],
            chapterExcerpt: "الاختراق الأخلاقي هو فن الفهم العميق لقواعد النظام لاكتشاف الثغرات وتأمينها."
          }
        }
      },
      {
        id: "book-10",
        title: "Cracking the Coding Interview",
        author: "Gayle Laakmann McDowell",
        category: "Placement & DSA",
        coverImage: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=350&auto=format&fit=crop&q=80",
        rating: 4.97,
        pages: 708,
        shelfLocation: "Block 34, Central Library, Shelf PL-001",
        status: "Available (Digital + 25 Physical Copies)",
        translations: {
          en: {
            summary: "189 programming questions and solutions based on real technical interviews at Google, Microsoft, Apple, and Amazon. The supreme preparation manual for campus placements.",
            keyTakeaways: [
              "The 5-step framework to approach unknown coding interview problems.",
              "Big-O mastery: spatial, temporal, and recursive complexity trees.",
              "Comprehensive solutions across Trees, Linked Lists, Bit Manipulation, and Dynamic Programming."
            ],
            chapterExcerpt: "Interviewers care less about whether you get the exact right answer immediately, and much more about how you think, communicate, handle hints, and structure your edge case validation."
          },
          hi: {
            summary: "कैंपस प्लेसमेंट और टेक इंटरव्यू की तैयारी के लिए दुनिया की नंबर 1 किताब। गूगल, माइक्रोसॉफ्ट और अमेज़ॅन जैसे शीर्ष नियोक्ताओं के 189 वास्तविक कोडिंग प्रश्न।",
            keyTakeaways: [
              "अज्ञात कोडिंग समस्याओं को हल करने का 5-चरणीय ढांचा।",
              "डेटा संरचनाओं (ट्री, ग्राफ, डीपी) की गहन तैयारी।"
            ],
            chapterExcerpt: "साक्षात्कारकर्ता इस बात की परवाह करते हैं कि आप समस्या के बारे में कैसे सोचते हैं और अपनी सोच को कैसे समझाते हैं।"
          },
          pa: {
            summary: "ਕੈਂਪਸ ਪਲੇਸਮੈਂਟ ਕੋਡਿੰਗ ਇੰਟਰਵਿਊ ਦੀ ਤਿਆਰੀ ਲਈ ਸਭ ਤੋਂ ਵਧੀਆ ਕਿਤਾਬ।",
            keyTakeaways: [
              "ਡਾਟਾ ਸਟ੍ਰਕਚਰ ਅਤੇ ਐਲਗੋਰਿਦਮ ਦੇ 189 ਪ੍ਰਮਾਣਿਕ ਸਵਾਲ।"
            ],
            chapterExcerpt: "ਇੰਟਰਵਿਊ ਵਿੱਚ ਸਹੀ ਸੋਚ ਅਤੇ ਸੰਚਾਰ ਸਭ ਤੋਂ ਮਹੱਤਵਪੂਰਨ ਹੁੰਦਾ ਹੈ।"
          },
          ta: {
            summary: "கூகிள், மைக்ரோசாப்ட் போன்ற முன்னணி நிறுவனங்களின் வேலைவாய்ப்பு நேர்காணலில் கேட்கப்படும் 189 நிஜ நிரலாக்க கேள்விகள்.",
            keyTakeaways: [
              "புரோகிராமிங் நேர்காணல்களை வெற்றிகரமாக எதிர்கொள்ளும் உத்திகள்."
            ],
            chapterExcerpt: "உங்கள் சிந்தனை செயல்முறை மற்றும் தொடர்புத் திறனே நேர்காணலில் வெற்றியைத் தீர்மானிக்கிறது."
          },
          te: {
            summary: "టాప్ టెక్ కంపెనీల ప్లేస్‌మెంట్ ఇంటర్వ్యూలను ఎదుర్కోవడానికి ప్రామాణిక గైడ్.",
            keyTakeaways: [
              "కోడింగ్ సమస్యలను పరిష్కరించే వ్యూహాలు మరియు డైనమిక్ ప్రోగ్రామింగ్."
            ],
            chapterExcerpt: "సమస్యను పరిష్కరించే విధానం మరియు ఆలోచనా సరళి చాలా ముఖ్యమైనవి."
          },
          es: {
            summary: "La biblia indiscutible para superar entrevistas técnicas en FAANG y startups de élite con 189 problemas resueltos paso a paso.",
            keyTakeaways: [
              "Marco mental de 5 pasos para abordar cualquier problema desconocido.",
              "Dominio absoluto de la notación Big-O y casos límite."
            ],
            chapterExcerpt: "A los entrevistadores les importa tu proceso de razonamiento tanto o más que el resultado final."
          },
          fr: {
            summary: "Le livre de préparation ultime pour décrocher un poste d'ingénieur logiciel dans les plus grandes entreprises de la tech.",
            keyTakeaways: [
              "Méthode éprouvée en 5 étapes pour structurer sa réflexion en entretien.",
              "189 questions d'algorithmique décortiquées en détail."
            ],
            chapterExcerpt: "L'entretien d'embauche technique est avant tout une session de collaboration et de communication."
          },
          de: {
            summary: "Das Standardwerk zur erfolgreichen Vorbereitung auf Coding-Interviews bei internationalen Top-Technologieunternehmen.",
            keyTakeaways: [
              "Strukturierte 5-Stufen-Methode für unbekannte Aufgaben.",
              "Umfassende Algorithmen- und Datenstruktur-Sammlung."
            ],
            chapterExcerpt: "Der Interviewer bewertet vor allem, wie strukturiert und transparent du an Probleme herangehst."
          },
          ja: {
            summary: "世界的大手IT企業のコーディング面接を完全突破するための指南書。189問の実戦問題と模範解答を収録。",
            keyTakeaways: [
              "未知の問題に挑むための5段階のアプローチ手順。",
              "アルゴリズム、計算量、エッジケースの徹底的検証手法。"
            ],
            chapterExcerpt: "面接官は単なる正解以上に、思考プロセス、質問に対する対話能力、論理的構成力を見ている。"
          },
          ar: {
            summary: "الكتاب الأول عالمياً للتحضير لمقابلات التوظيف البرمجية في كبرى الشركات العالمية مثل جوجل ومايكروسوفت وأمازون.",
            keyTakeaways: [
              "إطار العمل الخماسي لحل أي مسألة برمجية غير مألوفة في المقابلة.",
              "189 مسألة برمجية حقيقية مع الشرح التفصيلي لتعقيداتها."
            ],
            chapterExcerpt: "المقابلون يركزون على طريقة تفكيرك وقدرتك على التواصل الهندسي أكثر من مجرد الحصول على الكود النهائي."
          }
        }
      },
      {
        id: "book-11",
        title: "Computer Networking: A Top-Down Approach",
        author: "James Kurose, Keith Ross",
        category: "Cybersecurity & Networks",
        coverImage: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=350&auto=format&fit=crop&q=80",
        rating: 4.91,
        pages: 864,
        shelfLocation: "Block 34, Central Library, Shelf NET-301",
        status: "Available (Digital + 16 Physical Copies)",
        translations: {
          en: {
            summary: "Motivates networking concepts by looking from the application layer down to the physical layer. Covers modern Internet protocols including HTTP/2, HTTP/3 (QUIC), DNS, TCP congestion control, and BGP routing.",
            keyTakeaways: [
              "Application Layer: HTTP, WebSockets, DNS, and Peer-to-Peer systems.",
              "Transport Layer: TCP flow control, 3-way handshakes, UDP, and QUIC protocol.",
              "Network & Security: IPv4/IPv6, Dijkstra link-state routing, BGP, and TLS/SSL encryption."
            ],
            chapterExcerpt: "The Internet is arguably the largest and most complex engineered system ever created by humanity. By starting at the application layer, we explore the protocols that programmers touch every day before descending into packet switching and routing fabrics."
          },
          hi: {
            summary: "कंप्यूटर नेटवर्किंग पर शीर्ष-से-नीचे दृष्टिकोण वाली सबसे लोकप्रिय पुस्तक। इंटरनेट प्रोटोकॉल, टीसीपी/आईपी, डीएनएस और नेटवर्क सुरक्षा की समग्र समझ प्रदान करती है।",
            keyTakeaways: [
              "एप्लिकेशन लेयर से फिजिकल लेयर तक का संपूर्ण विश्लेषण।",
              "टीसीपी 3-वे हैंडशेक, प्रवाह नियंत्रण और कंजेशन नियंत्रण।"
            ],
            chapterExcerpt: "इंटरनेट मानवता द्वारा निर्मित सबसे जटिल प्रणालियों में से एक है।"
          },
          pa: {
            summary: "ਕੰਪਿਊਟਰ ਨੈੱਟਵਰਕਿੰਗ ਅਤੇ ਇੰਟਰਨੈੱਟ ਪ੍ਰੋਟੋਕੋਲਜ਼ ਨੂੰ ਸਮਝਣ ਲਈ ਉੱਤਮ ਗਾਈਡ।",
            keyTakeaways: [
              "HTTP, TCP/IP, ਅਤੇ ਨੈੱਟਵਰਕ ਸੁਰੱਖਿਆ ਸਿਧਾਂਤ।"
            ],
            chapterExcerpt: "ਇੰਟਰਨੈੱਟ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ, ਇਸਦੀ ਪੂਰੀ ਸਮਝ ਪ੍ਰਾਪਤ ਕਰੋ।"
          },
          ta: {
            summary: "கணினி நெட்வொர்க்கிங் மற்றும் இணைய நெறிமுறைகளை (Protocols) எளிமையாக விளக்கும் தலைசிறந்த புத்தகம்.",
            keyTakeaways: [
              "HTTP, DNS, TCP மற்றும் இணைய பாதுகாப்பு நெறிமுறைகள்."
            ],
            chapterExcerpt: "இணையம் மனிதனால் உருவாக்கப்பட்ட மிகவும் சிக்கலான மற்றும் அற்புதமான அமைப்பாகும்."
          },
          te: {
            summary: "కంప్యూటర్ నెట్‌వర్కింగ్ మరియు ఇంటర్నెట్ ఆర్కిటెక్చర్‌ను సమగ్రంగా వివరించే ప్రామాణిక పాఠ్యపుస్తకం.",
            keyTakeaways: [
              "నెట్‌వర్క్ లేయర్స్, TCP/IP మరియు డేటా ప్యాకెట్ రూటింగ్."
            ],
            chapterExcerpt: "ఇంటర్నెట్ ప్రోటోకాల్స్ పనిచేసే విధానాన్ని అర్థం చేసుకోండి."
          },
          es: {
            summary: "El enfoque descendente (Top-Down) más aclamado para entender redes de ordenadores, protocolos de Internet y ciberseguridad.",
            keyTakeaways: [
              "Capa de aplicación: HTTP/2, HTTP/3 (QUIC), DNS y CDNs.",
              "Capa de transporte: Control de flujo TCP, UDP y algoritmos de congestión."
            ],
            chapterExcerpt: "Internet es probablemente el sistema más colosal y sofisticado jamás diseñado por el ser humano."
          },
          fr: {
            summary: "L'approche descendante moderne pour maîtriser les réseaux informatiques, les architectures Internet et le protocole TCP/IP.",
            keyTakeaways: [
              "De la couche application aux protocoles de routage BGP.",
              "Mécanismes de transport fiables et chiffrement TLS."
            ],
            chapterExcerpt: "Comprendre Internet commence par les applications avec lesquelles nous interagissons quotidiennement."
          },
          de: {
            summary: "Das weltweit führende Lehrbuch für Rechnernetze und Internetprotokolle mit modernem Top-Down-Ansatz.",
            keyTakeaways: [
              "Anwendungsschicht bis Bitübertragungsschicht.",
              "TCP-Staukontrolle, QUIC, DNS und sicheres Routing."
            ],
            chapterExcerpt: "Das Internet ist eines der beeindruckendsten Ingenieurbauwerke der Menschheitsgeschichte."
          },
          ja: {
            summary: "トップダウンアプローチによるコンピュータネットワークの名著。アプリケーション層から説き起こし、TCP/IPの深奥を解明。",
            keyTakeaways: [
              "HTTP/2、HTTP/3（QUIC）、DNS、CDNなどのアプリケーション基盤。",
              "TCPフロー制御、ふくそう制御、BGPルーティングプロトコル。"
            ],
            chapterExcerpt: "インターネットは人類がこれまでに作り上げた最も巨大で複雑な人工システムである。"
          },
          ar: {
            summary: "المرجع الشامل لشبكات الحاسوب والإنترنت باستخدام منهجية من القمة إلى القاع (Top-Down)، متضمناً أحدث البروتوكولات الأمنية.",
            keyTakeaways: [
              "طبقات الشبكة من طبقة التطبيقات وحتى طبقة الربط والفيزياء.",
              "بروتوكولات النقل والتحكم في التدفق والتشفير الشبكي."
            ],
            chapterExcerpt: "الإنترنت هو أضخم نظام هندسي متكامل أبدعته البشرية على الإطلاق."
          }
        }
      }
    ]
  },

  // 5. PROJECTS HUB DATA
  projects: {
    campusProjects: [
      {
        id: "proj-1",
        title: "UniPulse: Smart Campus IoT Energy & HVAC Optimizer",
        domain: "IoT & Smart Cities",
        stage: "Working Hardware Prototype",
        team: ["Arjun Rao (ECE)", "Kavya Menon (CSE)", "Sahil Khan (Mech)"],
        tags: ["ESP32", "MQTT", "React Dashboard", "Python TimescaleDB"],
        lookingFor: ["FullStack React Developer", "Data Analyst"],
        github: "https://github.com/example/unipulse-iot",
        demoUrl: "https://unipulse-demo.lpu.edu",
        upvotes: 48,
        description: "Deploys LoRaWAN wireless sensor nodes across academic blocks to dynamically dim lighting and regulate AC temperatures, achieving a 22% reduction in campus electricity consumption."
      },
      {
        id: "proj-2",
        title: "MedChain: Tamper-Proof Electronic Medical Records & Consent",
        domain: "Web3 & Healthcare",
        stage: "Beta Testing",
        team: ["Divya Sharma (CSE)", "Kartik Goel (CSE)"],
        tags: ["Solidity", "Ethereum", "IPFS", "Next.js", "Tailwind"],
        lookingFor: ["Smart Contract Security Auditor", "UI/UX Designer"],
        github: "https://github.com/example/medchain-web3",
        demoUrl: "https://medchain.lpu.edu",
        upvotes: 63,
        description: "Enables patients to securely own their clinical history and grant time-limited biometric consent to doctors and hospitals with cryptographic zero-knowledge proofs."
      },
      {
        id: "proj-3",
        title: "DocuMind: Multilingual Conversational PDF & Research Assistant",
        domain: "Generative AI",
        stage: "Live MVP",
        team: ["Nikhil Verma (AI/ML)"],
        tags: ["FastAPI", "LangChain", "Vector DB (Chroma)", "React"],
        lookingFor: ["Frontend React Engineer", "DevOps/Docker Specialist"],
        github: "https://github.com/example/documind-ai",
        demoUrl: "https://documind-app.lpu.edu",
        upvotes: 89,
        description: "Retrieval-Augmented Generation (RAG) tool that lets university students chat with 500-page academic textbooks, generating flashcards and mind maps in 8 regional languages."
      }
    ],
    ideasBank: [
      {
        id: "idea-bank-1",
        title: "Automated Placement Cell Mock Interviewer with Facial & Audio Emotion Scoring",
        difficulty: "Advanced",
        techStack: ["WebRTC", "MediaPipe / OpenCV", "Whisper AI", "FastAPI", "React"],
        domain: "AI & EdTech",
        timeEstimate: "4 - 6 Weeks",
        summary: "A webcam-based interviewer that evaluates eye contact, speech pace, filler words ('um', 'like'), and technical correctness of student answers."
      },
      {
        id: "idea-bank-2",
        title: "Autonomous Campus Lost & Found with Computer Vision Image Matching",
        difficulty: "Intermediate",
        techStack: ["PyTorch / CLIP", "FastAPI", "React Native", "PostgreSQL"],
        domain: "Computer Vision & Mobile",
        timeEstimate: "3 - 4 Weeks",
        summary: "Allows students who found an item (keys, IDs, laptops) to snap a photo; AI automatically embeds the visual features and matches with reports submitted by lost owners."
      },
      {
        id: "idea-bank-3",
        title: "Decentralized Micro-Scholarship & Peer Tutoring Escrow Protocol",
        difficulty: "Intermediate",
        techStack: ["Polygon / Base", "Solidity", "Next.js", "Web3Auth"],
        domain: "FinTech & Web3",
        timeEstimate: "3 - 5 Weeks",
        summary: "Smart contract system where alumni can sponsor micro-scholarships unlocked automatically as students complete verified course milestones."
      },
      {
        id: "idea-bank-4",
        title: "Smart Hostel Food Waste Tracker with Edge Weighing Scale IoT",
        difficulty: "Beginner to Intermediate",
        techStack: ["Arduino / ESP32", "Load Cell HX711", "Firebase", "Chart.js Dashboard"],
        domain: "IoT & Sustainability",
        timeEstimate: "2 - 3 Weeks",
        summary: "Smart waste bin attached to hostel mess that logs real-time weight of discarded food on a live student leaderboard to foster awareness."
      }
    ]
  },

  // 6. IDEA-TO-REALITY ENGINE TEMPLATES & BLUEPRINTS
  ideaToRealityEngine: {
    domains: ["EdTech & Education", "HealthTech & MedTech", "FinTech & Web3", "AgriTech & Climate", "AI Agents & SaaS", "IoT & Hardware Automation", "Campus & Social Utility"],
    recommendations: {
      "EdTech & Education": {
        techStack: ["Next.js (React)", "Tailwind CSS", "FastAPI / Node.js", "Supabase / PostgreSQL", "OpenAI / Claude API", "Vercel + Docker"],
        architecture: "Client (Next.js SPA) -> API Gateway (FastAPI) -> Vector Store (pgvector) -> LLM Engine + Redis Cache -> PostgreSQL DB",
        sprintPlan: [
          { week: 1, focus: "User Persona & Wireframes", tasks: ["Interview 10 students/teachers", "Map core user journey", "Design Figma MVP screens", "Define DB schema"] },
          { week: 2, focus: "Core Logic & API Prototype", tasks: ["Setup authentication & database", "Implement core question/learning engine", "Integrate AI model prompts"] },
          { week: 3, focus: "Interactive UI & Polish", tasks: ["Build responsive student dashboard", "Add progress analytics & gamification badges", "Run latency optimizations"] },
          { week: 4, focus: "Beta Testing & Launch", tasks: ["Beta testing with 25 campus students", "Fix edge-case bugs", "Deploy on Vercel/Render", "Publish on Campus Hub"] }
        ],
        curatedTools: [
          { name: "Supabase", purpose: "Instant Auth & Postgres Database with vector support" },
          { name: "Shadcn UI / Tailwind", purpose: "Modern accessible component library" },
          { name: "LangChain / Vercel AI SDK", purpose: "AI agent orchestration and streaming responses" }
        ]
      },
      "HealthTech & MedTech": {
        techStack: ["React Native / Expo", "Node.js (Express)", "MongoDB / PostgreSQL", "WebRTC", "HIPAA/Consent Protocol", "AWS EC2"],
        architecture: "Mobile App (Expo) -> WebRTC Media Server -> Encryption Proxy -> Healthcare Data Store",
        sprintPlan: [
          { week: 1, focus: "Clinical Workflow & Compliance", tasks: ["Audit patient data privacy needs", "Design simple triage flow", "Draft consent architecture"] },
          { week: 2, focus: "Telehealth & Sensor Engine", tasks: ["Setup secure video/audio calling", "Connect health sensor or symptom parser", "Create doctor dashboard"] },
          { week: 3, focus: "End-to-End Testing", tasks: ["Conduct mock patient consultations", "Verify encryption at rest and in transit", "Optimize low-bandwidth mode"] },
          { week: 4, focus: "Pilot Run & Seed Pitch", tasks: ["Run pilot in campus clinic", "Record demo walkthrough video", "Submit to Incubation Grant"] }
        ],
        curatedTools: [
          { name: "LiveKit / Agora", purpose: "Ultra low latency audio/video WebRTC infrastructure" },
          { name: "Crypto-JS / Web Crypto API", purpose: "Client-side end-to-end encryption for patient files" }
        ]
      },
      "Default": {
        techStack: ["Modern React / Next.js", "Tailwind CSS", "Node.js / Python FastAPI", "PostgreSQL / SQLite", "GitHub Actions CI/CD"],
        architecture: "Client Layer -> REST/GraphQL Gateway -> Application Business Logic -> Relational Data Storage",
        sprintPlan: [
          { week: 1, focus: "Problem Discovery & Validation", tasks: ["Validate pain point with 15 target users", "Document Minimum Viable Feature set", "Set up Git repo & project board"] },
          { week: 2, focus: "MVP Architecture & Backend", tasks: ["Initialize backend API routes", "Configure database schema and seeds", "Implement user authentication"] },
          { week: 3, focus: "Frontend Experience & Integration", tasks: ["Connect UI components to live endpoints", "Handle edge cases and errors gracefully", "Add analytics telemetry"] },
          { week: 4, focus: "Deployment & User Onboarding", tasks: ["Configure production domain and SSL", "Deploy to cloud (Vercel/Render)", "Invite first 50 early adopters"] }
        ],
        curatedTools: [
          { name: "Tailwind CSS", purpose: "Rapid modern interface styling" },
          { name: "Postman / Thunder Client", purpose: "API testing and mock documentation" },
          { name: "GitHub Projects", purpose: "Agile Kanban sprint tracking" }
        ]
      }
    }
  }
};
