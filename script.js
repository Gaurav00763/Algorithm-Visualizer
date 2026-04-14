function openPanel(id) {
  document.getElementById('home').style.display = 'none';
  document.querySelectorAll('.panel').forEach((panel) => panel.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goHome() {
  document.getElementById('home').style.display = 'grid';
  document.querySelectorAll('.panel').forEach((panel) => panel.classList.remove('active'));
}

function parseNumberArray(value) {
  return value
    .split(',')
    .map((v) => Number(v.trim()))
    .filter((v) => !Number.isNaN(v));
}

function randomArray(inputId, size) {
  const arr = Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
  document.getElementById(inputId).value = arr.join(',');
}

function renderBars(containerId, arr) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  const maxVal = Math.max(...arr, 1);

  arr.forEach((value) => {
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.height = ((value / maxVal) * 230 + 30) + 'px';
    bar.textContent = value;
    container.appendChild(bar);
  });
}

// Quick Sort
function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

function runQuickSort() {
  const input = parseNumberArray(document.getElementById('quickInput').value);
  const sorted = quickSort([...input]);
  renderBars('quickBars', sorted);

  document.getElementById('quickOutput').textContent =
    'Input: ' + input.join(', ') + '\n' +
    'Sorted Output: ' + sorted.join(', ') + '\n' +
    'Time Complexity: Best O(n log n), Average O(n log n), Worst O(n²)\n' +
    'Space Complexity: O(log n)';
}

// Merge Sort
function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}

function runMergeSort() {
  const input = parseNumberArray(document.getElementById('mergeInput').value);
  const sorted = mergeSort([...input]);
  renderBars('mergeBars', sorted);

  document.getElementById('mergeOutput').textContent =
    'Input: ' + input.join(', ') + '\n' +
    'Sorted Output: ' + sorted.join(', ') + '\n' +
    'Time Complexity: O(n log n)\n' +
    'Space Complexity: O(n)';
}

// Kruskal
class DisjointSet {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }

  union(x, y) {
    const px = this.find(x);
    const py = this.find(y);

    if (px !== py) {
      this.parent[px] = py;
      return true;
    }
    return false;
  }
}

function runKruskal() {
  const vertices = Number(document.getElementById('kruskalVertices').value);
  const lines = document.getElementById('kruskalEdges').value.trim().split('\n');

  const edges = lines
    .map((line) => {
      const [u, v, w] = line.split(',').map(Number);
      return { u, v, weight: w };
    })
    .filter((edge) => ![edge.u, edge.v, edge.weight].some(Number.isNaN));

  edges.sort((a, b) => a.weight - b.weight);
  const ds = new DisjointSet(vertices);
  const mst = [];
  let minCost = 0;

  for (const edge of edges) {
    if (ds.union(edge.u, edge.v)) {
      mst.push(edge);
      minCost += edge.weight;
    }
  }

  document.getElementById('kruskalOutput').textContent =
    'Edges selected in MST:\n' +
    mst.map((e) => `${e.u} - ${e.v} : ${e.weight}`).join('\n') + '\n\n' +
    'Minimum Cost: ' + minCost + '\n' +
    'Time Complexity: O(E log E)';
}

// Dijkstra
function parseMatrix(text) {
  return text
    .trim()
    .split('\n')
    .map((row) => row.split(',').map((v) => Number(v.trim())));
}

function dijkstra(graph, source) {
  const n = graph.length;
  const dist = Array(n).fill(Infinity);
  const visited = Array(n).fill(false);

  dist[source] = 0;

  for (let count = 0; count < n - 1; count++) {
    let u = -1;
    let min = Infinity;

    for (let i = 0; i < n; i++) {
      if (!visited[i] && dist[i] < min) {
        min = dist[i];
        u = i;
      }
    }

    if (u === -1) break;

    visited[u] = true;

    for (let v = 0; v < n; v++) {
      if (!visited[v] && graph[u][v] !== 0 && dist[u] + graph[u][v] < dist[v]) {
        dist[v] = dist[u] + graph[u][v];
      }
    }
  }

  return dist;
}

function runDijkstra() {
  const graph = parseMatrix(document.getElementById('dijkstraMatrix').value);
  const source = Number(document.getElementById('dijkstraSource').value);
  const dist = dijkstra(graph, source);

  document.getElementById('dijkstraOutput').textContent =
    'Source Vertex: ' + source + '\n\n' +
    dist.map((d, i) => `Distance from ${source} to ${i} = ${d}`).join('\n') + '\n\n' +
    'Time Complexity: O(V²)';
}

// 0/1 Knapsack
function knapsack(weights, values, capacity) {
  const n = weights.length;
  const dp = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    for (let w = 1; w <= capacity; w++) {
      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(
          values[i - 1] + dp[i - 1][w - weights[i - 1]],
          dp[i - 1][w]
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  return { maxProfit: dp[n][capacity], table: dp };
}

function runKnapsack() {
  const weights = parseNumberArray(document.getElementById('knapsackWeights').value);
  const values = parseNumberArray(document.getElementById('knapsackValues').value);
  const capacity = Number(document.getElementById('knapsackCapacity').value);
  const result = knapsack(weights, values, capacity);

  document.getElementById('knapsackOutput').textContent =
    'Weights: ' + weights.join(', ') + '\n' +
    'Values: ' + values.join(', ') + '\n' +
    'Capacity: ' + capacity + '\n\n' +
    'Maximum Profit: ' + result.maxProfit + '\n' +
    'Time Complexity: O(nW)';
}

// Warshall
function warshall(matrix) {
  const n = matrix.length;
  const path = matrix.map((row) => [...row]);

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        path[i][j] = (path[i][j] || (path[i][k] && path[k][j])) ? 1 : 0;
      }
    }
  }

  return path;
}

function matrixToTable(matrix) {
  let html = '<table><tr><th></th>';

  for (let i = 0; i < matrix.length; i++) {
    html += `<th>${i}</th>`;
  }

  html += '</tr>';

  for (let i = 0; i < matrix.length; i++) {
    html += `<tr><th>${i}</th>`;
    for (let j = 0; j < matrix.length; j++) {
      html += `<td>${matrix[i][j]}</td>`;
    }
    html += '</tr>';
  }

  html += '</table>';
  return html;
}

function runWarshall() {
  const matrix = parseMatrix(document.getElementById('warshallMatrix').value);
  const result = warshall(matrix);

  document.getElementById('warshallOutput').textContent =
    'Transitive Closure Matrix generated successfully.\n' +
    'Time Complexity: O(n³)';

  document.getElementById('warshallTable').innerHTML = matrixToTable(result);
}

// Subset Sum
function subsetSum(arr, target) {
  const result = [];

  function backtrack(index, currentSubset, currentSum) {
    if (currentSum === target) {
      result.push([...currentSubset]);
      return;
    }

    if (index >= arr.length || currentSum > target) return;

    currentSubset.push(arr[index]);
    backtrack(index + 1, currentSubset, currentSum + arr[index]);
    currentSubset.pop();
    backtrack(index + 1, currentSubset, currentSum);
  }

  backtrack(0, [], 0);
  return result;
}

function runSubsetSum() {
  const arr = parseNumberArray(document.getElementById('subsetInput').value);
  const target = Number(document.getElementById('subsetTarget').value);
  const result = subsetSum(arr, target);

  document.getElementById('subsetOutput').textContent =
    'Set: ' + arr.join(', ') + '\n' +
    'Target Sum: ' + target + '\n\n' +
    (result.length
      ? 'Subsets Found:\n' + result.map((s) => '{ ' + s.join(', ') + ' }').join('\n')
      : 'No subset found') + '\n\n' +
    'Time Complexity: O(2ⁿ)';
}

window.onload = function () {
  runQuickSort();
  runMergeSort();
};
