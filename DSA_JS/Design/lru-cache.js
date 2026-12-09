// Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.

// Implement the LRUCache class:

// LRUCache(int capacity) Initialize the LRU cache with positive size capacity.
// int get(int key) Return the value of the key if the key exists, otherwise return -1.
// void put(int key, int value) Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key.
// The functions get and put must each run in O(1) average time complexity.

 

// Example 1:

// Input
// ["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]
// [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]
// Output
// [null, null, null, 1, null, -1, null, -1, 3, 4]

// Explanation
// LRUCache lRUCache = new LRUCache(2);
// lRUCache.put(1, 1); // cache is {1=1}
// lRUCache.put(2, 2); // cache is {1=1, 2=2}
// lRUCache.get(1);    // return 1
// lRUCache.put(3, 3); // LRU key was 2, evicts key 2, cache is {1=1, 3=3}
// lRUCache.get(2);    // returns -1 (not found)
// lRUCache.put(4, 4); // LRU key was 1, evicts key 1, cache is {4=4, 3=3}
// lRUCache.get(1);    // return -1 (not found)
// lRUCache.get(3);    // return 3
// lRUCache.get(4);    // return 4


/**
 * @param {number} capacity
 */
 class Node {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.prev = null;
        this.next = null;
    }
}
var LRUCache = function(capacity) {
    this.capacity = capacity;
    this.map = new Map();

    this.head = new Node(0, 0);
    this.tail = new Node(0, 0);

    this.head.next = this.tail;
    this.tail.prev = this.head;
};

// Helper: remove a node from DLL
LRUCache.prototype.removeNode = function(node) {
    let prev = node.prev;
    let next = node.next;
    prev.next = next;
    next.prev = prev;
};

// Helper: insert node right after head (most recent)
LRUCache.prototype.addToHead = function(node) {
    node.next = this.head.next;
    node.prev = this.head;

    this.head.next.prev = node;
    this.head.next = node;
};
/** 
 * @param {number} key
 * @return {number}
 */
LRUCache.prototype.get = function(key) {
    if (!this.map.has(key)) return -1;

    let node = this.map.get(key);

    this.removeNode(node);
    this.addToHead(node);

    return node.value;
    
};

/** 
 * @param {number} key 
 * @param {number} value
 * @return {void}
 */
LRUCache.prototype.put = function(key, value) {
    
     if (this.map.has(key)) {
        let existing = this.map.get(key);
        existing.value = value;

        this.removeNode(existing);
        this.addToHead(existing);
        return;
    }


    let node = new Node(key, value);
    this.map.set(key, node);
    this.addToHead(node);

    if (this.map.size > this.capacity) {
        let lru = this.tail.prev;

        this.removeNode(lru);
        this.map.delete(lru.key);
    }
};

/** 
 * Your LRUCache object will be instantiated and called as such:
 * var obj = new LRUCache(capacity)
 * var param_1 = obj.get(key)
 * obj.put(key,value)
 */



class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();

    this.head = new Node("head", 0);
    this.tail = new Node("tail", 0);

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  insert(node) {
    node.next = this.head.next;
    node.prev = this.head;

    this.head.next.prev = node;
    this.head.next = node;
  }

  get(key) {
    if (!this.map.has(key)) {
      console.log(`GET ${key} → -1 (not found)`);
      return -1;
    }

    const node = this.map.get(key);
    this.remove(node);
    this.insert(node);

    console.log(`GET ${key} → ${node.value}`);
    this.printCache();
    return node.value;
  }

  put(key, value) {
    if (this.map.has(key)) {
      this.remove(this.map.get(key));
    }

    const newNode = new Node(key, value);
    this.insert(newNode);
    this.map.set(key, newNode);

    if (this.map.size > this.capacity) {
      const lru = this.tail.prev;
      this.remove(lru);
      this.map.delete(lru.key);
      console.log(`Removed LRU → ${lru.key}`);
    }

    console.log(`PUT ${key}`);
    this.printCache();
  }

  // 🔥 Print current state
  printCache() {
    let curr = this.head.next;
    let result = [];

    while (curr !== this.tail) {
      result.push(`${curr.key}:${curr.value}`);
      curr = curr.next;
    }

    console.log("Cache:", result.join(" ⇄ "));
    console.log("------------------------");
  }
}

const cache = new LRUCache(2);

cache.put(1, 10);
cache.put(2, 20);

cache.get(1);

cache.put(3, 30);

cache.get(2);



//2nd only js map approach

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
    }

  get(key){
    if(!this.cache.has(key)) return -1

    //get the value
    let value= this.cache.get(key)
    // Move key to most recently used position
         this.cache.delete(key);
        this.cache.set(key, value);
     return value;
    
  }
  //insert or update the value

  put(key,value){
      // If key already exists, remove it first
    if(this.cache.has(key)){
      this.cache.delete(key);
    }
     // Insert at the end (most recently used)
        this.cache.set(key, value);

    // Check capacity
        if (this.cache.size > this.capacity) {

            // First key is least recently used
            const oldestKey = this.cache.keys().next().value;
          console.log("oldestKey",oldestKey)

            // Remove least recently used item
            this.cache.delete(oldestKey);
        }
  }

      // Optional: display cache
    display() {
        console.log([...this.cache.entries()]);
    }

}

const cache = new LRUCache(3);

cache.put(1, "A");
cache.put(2, "B");
cache.put(3, "C");

cache.display();

console.log("Get 1:", cache.get(1));
cache.display();
cache.put(4, "D");

cache.display();
cache.put(1, "E");
cache.display();
console.log("Get 2:", cache.get(2));




