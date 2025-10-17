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
            this.tail.next = this.head; // maintain circular link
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

    addNodeAt(position, data) {
        const newNode = new Node(data);
        if (position < 1) {
            alert("Invalid position!");
            return;
        }

        if (position === 1) {
            // Insert at head
            if (!this.head) {
                this.head = newNode;
                this.tail = newNode;
                newNode.next = this.head;
            } else {
                newNode.next = this.head;
                this.tail.next = newNode; // Update tail's reference to maintain circular nature
                this.head = newNode;
            }
        } else {
            let current = this.head, prev = null;
            let count = 1;

            do {
                if (count === position) break;
                prev = current;
                current = current.next;
                count++;
            } while (current !== this.head);

            if (count < position) {
                alert("Position out of bounds!");
                return;
            }

            prev.next = newNode;
            newNode.next = current;

            // If inserted at the last position, update tail
            if (current === this.head) {
                this.tail = newNode;
            }
        }

        this.renderList();
    }

    removeNodeAt(position) {
        if (!this.head) {
            alert("List is empty!");
            return;
        }

        if (position === 1) {
            // Remove head node
            if (this.head === this.tail) {
                this.head = this.tail = null;
            } else {
                this.tail.next = this.head.next; // Update tail's reference
                this.head = this.head.next;
            }
        } else {
            let current = this.head, prev = null;
            let count = 1;

            do {
                if (count === position) break;
                prev = current;
                current = current.next;
                count++;
            } while (current !== this.head);

            if (count < position) {
                alert("Position out of bounds!");
                return;
            }

            prev.next = current.next;

            // If deleted node was the tail, update the tail reference
            if (current === this.tail) {
                this.tail = prev;
            }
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
        do {
            result += current.data + ' → ';
            current = current.next;
        } while (current !== this.head);

        result = result.slice(0, -3); // remove the trailing arrow
        document.getElementById('traversedList').innerHTML = 'List Traversal: ' + result;
    }

    renderList() {
        const listContainer = document.getElementById('listContainer');
        listContainer.innerHTML = '';

        if (this.head === null) return;

        let current = this.head;
        const totalNodes = this.getNodeCount();
        const angleStep = (2 * Math.PI) / totalNodes;

        let index = 0;
        do {
            const nodeElement = document.createElement('div');
            nodeElement.classList.add('node');
            nodeElement.innerHTML = current.data;

            const angle = angleStep * index;
            const radius = 120;
            const x = Math.cos(angle) * radius + 150;
            const y = Math.sin(angle) * radius + 150;
            nodeElement.style.left = `${x}px`;
            nodeElement.style.top = `${y}px`;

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
        document.getElementById('nodeValue').value = '';
    } else {
        alert("Please enter a node value.");
    }
}

function removeNode() {
    cll.removeNode();
}

function addNodeAtPosition() {
    const nodeValue = document.getElementById('nodeValue').value;
    const position = parseInt(prompt("Enter the position to insert:"));
    if (nodeValue && !isNaN(position)) {
        cll.addNodeAt(position, nodeValue);
        document.getElementById('nodeValue').value = '';
    } else {
        alert("Please enter a valid node value and position.");
    }
}

function removeNodeAtPosition() {
    const position = parseInt(prompt("Enter the position to remove:"));
    if (!isNaN(position)) {
        cll.removeNodeAt(position);
    } else {
        alert("Please enter a valid position.");
    }
}

function traverseList() {
    cll.traverseList();
}
