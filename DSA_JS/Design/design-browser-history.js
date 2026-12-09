// You have a browser of one tab where you start on the homepage and you can visit another url, get back in the history number of steps or move forward in the history number of steps.

// Implement the BrowserHistory class:

// BrowserHistory(string homepage) Initializes the object with the homepage of the browser.
// void visit(string url) Visits url from the current page. It clears up all the forward history.
// string back(int steps) Move steps back in history. If you can only return x steps in the history and steps > x, you will return only x steps. Return the current url after moving back in history at most steps.
// string forward(int steps) Move steps forward in history. If you can only forward x steps in the history and steps > x, you will forward only x steps. Return the current url after forwarding in history at most steps.
 

// Example:

// Input:
// ["BrowserHistory","visit","visit","visit","back","back","forward","visit","forward","back","back"]
// [["leetcode.com"],["google.com"],["facebook.com"],["youtube.com"],[1],[1],[1],["linkedin.com"],[2],[2],[7]]
// Output:
// [null,null,null,null,"facebook.com","google.com","facebook.com",null,"linkedin.com","google.com","leetcode.com"]

// Explanation:
// BrowserHistory browserHistory = new BrowserHistory("leetcode.com");
// browserHistory.visit("google.com");       // You are in "leetcode.com". Visit "google.com"
// browserHistory.visit("facebook.com");     // You are in "google.com". Visit "facebook.com"
// browserHistory.visit("youtube.com");      // You are in "facebook.com". Visit "youtube.com"
// browserHistory.back(1);                   // You are in "youtube.com", move back to "facebook.com" return "facebook.com"
// browserHistory.back(1);                   // You are in "facebook.com", move back to "google.com" return "google.com"
// browserHistory.forward(1);                // You are in "google.com", move forward to "facebook.com" return "facebook.com"
// browserHistory.visit("linkedin.com");     // You are in "facebook.com". Visit "linkedin.com"
// browserHistory.forward(2);                // You are in "linkedin.com", you cannot move forward any steps.
// browserHistory.back(2);                   // You are in "linkedin.com", move back two steps to "facebook.com" then to "google.com". return "google.com"
// browserHistory.back(7);                   // You are in "google.com", you can move back only one step to "leetcode.com". return "leetcode.com"


/**
 * @param {string} homepage
 */
function Node(url) {
    this.url = url;
    this.prev = null;
    this.next = null;
}
var BrowserHistory = function(homepage) {
     this.current = new Node(homepage);
};

/** 
 * @param {string} url
 * @return {void}
 */
BrowserHistory.prototype.visit = function(url) {
    const newNode = new Node(url);

    this.current.next = newNode;  
    newNode.prev = this.current; 

    this.current = newNode;   
    
};

/** 
 * @param {number} steps
 * @return {string}
 */
BrowserHistory.prototype.back = function(steps) {
        while (steps > 0 && this.current.prev !== null) {
        this.current = this.current.prev;
        steps--;
    }
    return this.current.url;
    
};

/** 
 * @param {number} steps
 * @return {string}
 */
BrowserHistory.prototype.forward = function(steps) {
        while (steps > 0 && this.current.next !== null) {
        this.current = this.current.next;
        steps--;
    }
    return this.current.url;
};

/** 
 * Your BrowserHistory object will be instantiated and called as such:
 * var obj = new BrowserHistory(homepage)
 * obj.visit(url)
 * var param_2 = obj.back(steps)
 * var param_3 = obj.forward(steps)
 */

class Node {
  constructor(url) {
    this.url = url;
    this.prev = null;
    this.next = null;
  }
}

class BrowserHistory {
  constructor(homepage) {
    this.current = new Node(homepage);
  }

  visit(url) {
    const newNode = new Node(url);

    // Remove forward history
    this.current.next = null;

    // Link new node
    newNode.prev = this.current;
    this.current.next = newNode;

    // Move current
    this.current = newNode;

    console.log(`VISIT → ${url}`);
    this.printHistory();
  }

  back(steps) {
    while (steps > 0 && this.current.prev) {
      this.current = this.current.prev;
      steps--;
    }

    console.log(`BACK → ${this.current.url}`);
    this.printHistory();
    return this.current.url;
  }

  forward(steps) {
    while (steps > 0 && this.current.next) {
      this.current = this.current.next;
      steps--;
    }

    console.log(`FORWARD → ${this.current.url}`);
    this.printHistory();
    return this.current.url;
  }

  // 🔥 Print full history
  printHistory() {
    let temp = this.current;

    // Go to head
    while (temp.prev) {
      temp = temp.prev;
    }

    let result = [];
    while (temp) {
      if (temp === this.current) {
        result.push(`[${temp.url}]`); // highlight current
      } else {
        result.push(temp.url);
      }
      temp = temp.next;
    }

    console.log("History:", result.join(" ⇄ "));
    console.log("------------------------");
  }
}
const browser = new BrowserHistory("google.com");

browser.visit("youtube.com");
browser.visit("facebook.com");

browser.back(1);
browser.back(1);

browser.forward(1);

browser.visit("linkedin.com");

browser.forward(2); // should not move
browser.back(2);