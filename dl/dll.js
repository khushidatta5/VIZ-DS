class Node {
    constructor(data) {
      this.data = data;
      this.prev = null;
      this.next = null;
    }
  }
  
  class DoublyLinkedList {
    constructor() {
      this.head = null;
      this.tail = null;
    }
  
    addNode(data) {
      const newNode = new Node(data);
  
      if (this.tail === null) {
        this.head = newNode;
        this.tail = newNode;
      } else {
        this.tail.next = newNode;
        newNode.prev = this.tail;
        this.tail = newNode;
      }
      this.renderList();
    }
  
    removeNode() {
      if (this.tail === null) return;
  
      if (this.tail.prev === null) {
        this.head = this.tail = null;
      } else {
        this.tail = this.tail.prev;
        this.tail.next = null;
      }
      this.renderList();
    }
  
    traverseList() {
      let current = this.head;
      let result = '';
      while (current) {
        result += current.data + ' <-> ';
        current = current.next;
      }
      result = result.slice(0, -5);
      alert('List Traversal: ' + result);
    }
  
    renderList() {
      const listContainer = document.getElementById('listContainer');
      listContainer.innerHTML = '';
  
      let current = this.head;
      while (current) {
        const nodeElement = document.createElement('div');
        nodeElement.classList.add('node');
        nodeElement.innerHTML = current.data;
        if (current.next) {
          const nextArrow = document.createElement('span');
          nextArrow.classList.add('next');
          nodeElement.appendChild(nextArrow);
        }
        listContainer.appendChild(nodeElement);
        current = current.next;
      }
    }
  }
  
  const dll = new DoublyLinkedList();
  
  function addNode() {
    const nodeValue = prompt('Enter value for new node:');
    if (nodeValue !== null) {
      dll.addNode(nodeValue);
    }
  }
  
  function removeNode() {
    dll.removeNode();
  }
  
  function traverseList() {
    dll.traverseList();
  }
  