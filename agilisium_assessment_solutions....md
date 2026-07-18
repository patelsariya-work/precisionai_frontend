# Agilisium HackerEarth Assessment — Solutions

---

## Problem 1 — Correct Pair Sum (Python)

### Problem Statement
Given an integer array `A` of size `N` (1-based indexing), find the sum of all values where the parity of the element differs from the parity of its index.

**Condition:** Include `A[i]` if `A[i] % 2 != i % 2`

### Constraints
- `1 ≤ T ≤ 10`
- `1 ≤ N ≤ 10^5`
- `1 ≤ A[i] ≤ 10^2`
- Sum of N for all test cases ≤ 10^5

### Solution

```python
def solve(N, A):
    ans = 0
    for idx, val in enumerate(A, start=1):
        if val % 2 != idx % 2:
            ans += val
    return ans
```

### Complexity
- **Time:** O(N)
- **Space:** O(1)

### Sample
| Input | Output |
|-------|--------|
| N=3, A=[1,2,3] | 0 |
| N=4, A=[2,3,4,5] | 14 |

---

## Problem 2 — Humidity / Average Temperature (MySQL)

### Problem Statement
Given a `weather` table, calculate the **average temperature/humidity per city per month** for the year 2021. Order results alphabetically by city, then chronologically by month.

### Table Schema
| Field | Type | Description |
|-------|------|-------------|
| id | INT | Unique record ID |
| city | VARCHAR | City name |
| temperature | INT | Humidity/temperature value |
| the_date | DATE | Date of the record |

### Solution

```sql
SELECT city, AVG(temperature) AS average_temperature
FROM weather
WHERE YEAR(the_date) = 2021
GROUP BY city, MONTH(the_date)
ORDER BY city ASC, MONTH(the_date) ASC;
```

### Sample
| city | average_temperature |
|------|-------------------|
| London | 6.0 |
| London | 2.5 |
| New York | -3.0 |
| Paris | 5.5 |
| Paris | 7.0 |

---

## Problem 3 — Wordplay (Python)

### Problem Statement
Given N words in a `word_list`, find the **maximum length** of a string formed by concatenating a subset of words such that the resulting string has **no duplicate characters**.

### Constraints
- `1 ≤ N ≤ 16`
- `word_list[i]` contains only `[a-z]`

### Solution (Bitmask DP)

```python
def solve(N, words):
    dp = {0}
    ans = 0
    for w in words:
        if len(set(w)) < len(w):
            continue
        mask = 0
        for ch in w:
            mask |= 1 << (ord(ch) - 97)
        new_masks = set()
        for existing in dp:
            if not (mask & existing):
                new_m = mask | existing
                new_masks.add(new_m)
                count = bin(new_m).count('1')
                if count > ans:
                    ans = count
        dp.update(new_masks)
    return ans
```

### Complexity
- **Time:** O(2^N × N)
- **Space:** O(2^N)

### Sample
| Input | Output |
|-------|--------|
| N=5, words=["ab","cd","ef","ab","de"] | 6 |
| N=2, words=["jm","ayvj"] | 4 |

### Explanation
- `"ab" + "cd" + "ef"` → `"abcdef"` (length 6, no duplicates) ✅
- `"de"` cannot be added since `d` and `e` already appear in `"abcdef"` ❌

---

## Problem 4 — Prize Distribution (Python)

### Problem Statement
Sarah manages N participants with scores in `marks[]`. She can **modify exactly one participant's score** to any positive integer. Find the **maximum number of tokens** (divisor value) that can be distributed equally to every participant.

> Maximize the GCD of the array after changing at most one element.

### Constraints
- `2 ≤ N ≤ 10^5`
- `1 ≤ marks[i] ≤ 10^9`

### Solution (Prefix + Suffix GCD)

```python
from math import gcd

def max_balls(N, marks):
    prefix = [0] * N
    suffix = [0] * N

    prefix[0] = marks[0]
    for i in range(1, N):
        prefix[i] = gcd(prefix[i-1], marks[i])

    suffix[N-1] = marks[N-1]
    for i in range(N-2, -1, -1):
        suffix[i] = gcd(suffix[i+1], marks[i])

    ans = 0
    for i in range(N):
        left = prefix[i-1] if i > 0 else 0
        right = suffix[i+1] if i < N-1 else 0
        ans = max(ans, gcd(left, right))

    return ans
```

### Complexity
- **Time:** O(N log(max_marks))
- **Space:** O(N)

### Sample
| Input | Output |
|-------|--------|
| N=3, marks=[12,3,11] | 3 |
| N=2, marks=[506058152, 722479674] | 722479674 |

### Explanation (Sample 1)
- Remove `11` → `gcd(12, 3) = 3`
- Bob changes `11` to `39` (divisible by 3)
- All scores `[12, 3, 39]` are divisible by **3** ✅

---

## Key Patterns Used

| Pattern | Problems Applied |
|---------|-----------------|
| Enumerate with 1-based index | Correct Pair Sum |
| SQL GROUP BY + AVG + YEAR/MONTH | Humidity |
| Bitmask DP | Wordplay |
| Prefix + Suffix GCD | Prize Distribution |
