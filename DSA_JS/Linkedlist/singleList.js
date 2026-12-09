// Node structure
class ListNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

// Linked List class
class SinglyLinkedList {
  constructor() {
    this.head = null;
  }

  // Insert at head
  insertAtHead(value) {
    const newNode = new ListNode(value);
    newNode.next = this.head;
    this.head = newNode;
  }

  // Insert at tail
  insertAtTail(value) {
    const newNode = new ListNode(value);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next) current = current.next;
    current.next = newNode;
  }

  // Delete by value
  delete(value) {
    if (!this.head) return;
    if (this.head.value === value) {
      this.head = this.head.next;
      return;
    }
    let current = this.head;
    while (current.next && current.next.value !== value) {
      current = current.next;
    }
    if (current.next) current.next = current.next.next;
  }

  // Find length
  length() {
    let count = 0, current = this.head;
    while (current) {
      count++;
      current = current.next;
    }
    return count;
  }

  // Reverse (iterative)
  reverse() {
    let prev = null, current = this.head;
    while (current) {
      let next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }
    this.head = prev;
  }

  // Find middle (two-pointer)
  findMiddle() {
    let slow = this.head, fast = this.head;
    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
    }
    return slow ? slow.value : null;
  }

  // Detect cycle (Floyd's algo)
  hasCycle() {
    let slow = this.head, fast = this.head;
    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
      if (slow === fast) return true;
    }
    return false;
  }

  // Utility: Print list
  printList() {
    let result = [];
    let current = this.head;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    console.log(result.join(" -> "));
  }
}

// ----------------------------
// Example Usage
// ----------------------------
const list = new SinglyLinkedList();

// Insert at tail
list.insertAtTail(10);
list.insertAtTail(20);
list.insertAtTail(30);
console.log("After inserting 10,20,30 at tail:");
list.printList();  // 10 -> 20 -> 30

// Insert at head
list.insertAtHead(5);
console.log("After inserting 5 at head:");
list.printList();  // 5 -> 10 -> 20 -> 30

// Delete a node
list.delete(20);
console.log("After deleting 20:");
list.printList();  // 5 -> 10 -> 30

// Find length
console.log("Length of list:", list.length());  // 3

// Find middle
console.log("Middle element:", list.findMiddle());  // 10

// Reverse list
list.reverse();
console.log("After reversing:");
list.printList();  // 30 -> 10 -> 5

// Detect cycle (should be false)
console.log("Has cycle?", list.hasCycle());  // false

// Manually create a cycle for testing
list.head.next.next = list.head;
console.log("Has cycle after manual cycle creation?", list.hasCycle());  // true