class Node {
    constructor(data) {
      this.data = data;
      this.next = null;
    }
  }
  
  class CircularLinkedList {
    constructor() {
      this.head = null;
      this.tail = null;
    }
  
    addNode(data) {
      const newNode = new Node(data);
  
      if (this.head === null) {
        this.head = newNode;
        this.tail = newNode;
        newNode.next = this.head; // circular reference
      } else {
        this.tail.next = newNode;
        this.tail = newNode;
        this.tail.next = this.head; // maintaining the circular link
      }
      this.renderList();
    }
  
    removeNode() {
      if (this.head === null) return;
  
      if (this.head === this.tail) {
        this.head = this.tail = null;
      } else {
        let current = this.head;
        while (current.next !== this.tail) {
          current = current.next;
        }
        current.next = this.head; // maintain circular reference
        this.tail = current;
      }
      this.renderList();
    }
  
    traverseList() {
      if (this.head === null) {
        document.getElementById('traversedList').innerHTML = 'The list is empty!';
        return;
      }
  
      let current = this.head;
      let result = '';
      let traverseSteps = 0;
      let circleStartNode = this.head; // store the starting point for traversal
  
      do {
        result += current.data + ' → ';
        current = current.next;
        traverseSteps++;
      } while (current !== circleStartNode && traverseSteps < 10); // limit to 10 to avoid infinite loop display
  
      result = result.slice(0, -3); // remove the trailing arrow
      document.getElementById('traversedList').innerHTML = 'List Traversal: ' + result;
    }
  
    renderList() {
      const listContainer = document.getElementById('listContainer');
      listContainer.innerHTML = '';
  
      if (this.head === null) return;
  
      let current = this.head;
      const totalNodes = this.getNodeCount();
      const angleStep = (2 * Math.PI) / totalNodes; // calculate angle step for circular positioning
  
      let index = 0;
      do {
        const nodeElement = document.createElement('div');
        nodeElement.classList.add('node');
        nodeElement.innerHTML = current.data;
        
        // Position the node in a circular manner
        const angle = angleStep * index;
        const radius = 120; // radius of the circle
        const x = Math.cos(angle) * radius + 150; // center at (150, 150)
        const y = Math.sin(angle) * radius + 150;
        nodeElement.style.left = `${x}px`;
        nodeElement.style.top = `${y}px`;
  
        // Add arrow showing circular connection
        const arrow = document.createElement('span');
        arrow.classList.add('arrow');
        arrow.innerHTML = '↻';
        nodeElement.appendChild(arrow);
        
        listContainer.appendChild(nodeElement);
        current = current.next;
        index++;
      } while (current !== this.head);
    }
  
    getNodeCount() {
      let count = 0;
      let current = this.head;
      if (current) {
        do {
          count++;
          current = current.next;
        } while (current !== this.head);
      }
      return count;
    }
  }
  
  const cll = new CircularLinkedList();
  
  function addNode() {
    const nodeValue = document.getElementById('nodeValue').value;
    if (nodeValue) {
      cll.addNode(nodeValue);
      document.getElementById('nodeValue').value = ''; // clear input field after adding node
    } else {
      alert("Please enter a node value.");
    }
  }
  
  function removeNode() {
    cll.removeNode();
  }
  
  function traverseList() {
    cll.traverseList();
  }
  