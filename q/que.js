// let queue = [];
// let address = 1000; // Starting address

// function enqueue() {
//     const inputValue = document.getElementById('inputValue').value;
//     if (inputValue) {
//         queue.push({ value: inputValue, address: address++ });
//         displayQueue();
//         document.getElementById('inputValue').value = '';
//     }
//     updateUI();
// }

// function dequeue() {
//     if (queue.length > 0) {
//         queue.shift();
//         displayQueue();
//     }
//     updateUI();
// }

// function reset() {
//     queue = [];
//     address = 1000; // Reset address
//     displayQueue();
// }

// function displayQueue() {
//     const queueContainer = document.getElementById('queue');
//     queueContainer.innerHTML = '';
//     queue.forEach((item, index) => {
//         const div = document.createElement('div');
//         div.className = 'queue-item';
//         div.innerHTML = `${item.value} <span class="node-address">[${item.address}]</span>`;
//         queueContainer.appendChild(div);

//         // Show animation
//         setTimeout(() => {
//             div.classList.add('show');
//         }, index * 100);
//     });
// }

// // Add dequeue animation
// function dequeueAnimation() {
//     const queueContainer = document.getElementById('queue');
//     const queueItems = queueContainer.getElementsByClassName('queue-item');
//     if (queueItems.length > 0) {
//         const firstItem = queueItems[0];
//         firstItem.classList.add('dequeue');
//         setTimeout(() => {
//             firstItem.remove();
//         }, 300);
//     }
// }

// // Update dequeue function to include animation
// let last_deq = -1
// function dequeue() {
//     if (queue.length > 0) {
//         last_deq = queue.shift().value;
//         console.log(last_deq);
//         dequeueAnimation();
   
//     }
//     updateUI(); // Update UI after the dequeue
// } 

// const topBox = document.querySelector('.sec1 .box');
// const lastPushedBox = document.querySelector('.sec2 .box');
// const lastPoppedBox = document.querySelector('.sec3 .box');
// const stackSizeBox = document.querySelector('.sec4 .box');


// // Function to update the UI based on the current stack state
// function updateUI(){
//     // Update the top of the stack
//     if (queue.length > 0) {
//         topBox.textContent = queue[queue.length - 1].value;
//         console.log(queue[queue.length - 1], 'hi')
//     } else {
//         topBox.textContent = "Empty";
//     }

//     // Update last pushed item
//     if (queue.length > 0) {
//         lastPushedBox.textContent = "0";
//         //lastPushedBox.textContent = queue[queue.length - 1].value;
//     } else {
//         lastPushedBox.textContent = "None";
//     }

//     // Update last popped item
//     if (last_deq != -1) {
//         lastPoppedBox.textContent = last_deq;
//     } else {
//         lastPoppedBox.textContent = "None";
//     }

//     // Update stack size
//     stackSizeBox.textContent = queue.length;
//     const underflow = document.getElementsByClassName("underflow")[0];
//     if (stackSizeBox.textContent == 0) {
//         underflow.textContent = "Queue underflow!!"; // Show underflow message if queue is empty
//     } else {
//         underflow.textContent = ""; // Clear underflow message if queue is not empty
//     }
// }





// let queue = [];
// let address = 1000; // Starting address

// function enqueue() {
//     const inputValue = document.getElementById('inputValue').value;
//     if (inputValue) {
//         queue.push({ value: inputValue, address: address++ });
//         displayQueue();
//         document.getElementById('inputValue').value = '';
//     }
//     updateUI();
// }

// function dequeue() {
//     if (queue.length > 0) {
//         last_deq = queue.shift().value;
//         dequeueAnimation();
//     }
//     updateUI(); // Update UI after the dequeue
// }

// function reset() {
//     queue = [];
//     address = 1000; // Reset address
//     displayQueue();
//     updateUI(); // Ensure UI updates on reset
// }

// function displayQueue() {
//     const queueContainer = document.getElementById('queue');
//     queueContainer.innerHTML = '';
//     queue.forEach((item, index) => {
//         const div = document.createElement('div');
//         div.className = 'queue-item';
//         div.innerHTML = `${item.value} <span class="node-address">[${item.address}]</span>`;
//         queueContainer.appendChild(div);

//         // Show animation
//         setTimeout(() => {
//             div.classList.add('show');
//         }, index * 100);
//     });
// }

// // Add dequeue animation
// function dequeueAnimation() {
//     const queueContainer = document.getElementById('queue');
//     const queueItems = queueContainer.getElementsByClassName('queue-item');
//     if (queueItems.length > 0) {
//         const firstItem = queueItems[0];
//         firstItem.classList.add('dequeue');
//         setTimeout(() => {
//             firstItem.remove();
//         }, 300);
//     }
// }

// let last_deq = -1;
// function updateUI() {
//     // Update the top of the stack
//     if (queue.length > 0) {
//         topBox.textContent = queue[queue.length - 1].value;
//     } else {
//         topBox.textContent = "Empty";
//     }

//     // Update last pushed item
//     if (queue.length > 0) {
//         lastPushedBox.textContent = queue[queue.length - 1].value;
//     } else {
//         lastPushedBox.textContent = "None";
//     }

//     // Update last popped item
//     if (last_deq != -1) {
//         lastPoppedBox.textContent = last_deq;
//     } else {
//         lastPoppedBox.textContent = "None";
//     }

//     // Update stack size
//     stackSizeBox.textContent = queue.length;

//     // Underflow check and message
//     const underflow = document.getElementsByClassName("underflow")[0];
//     if (queue.length == 0 || queue.length==-1) {
//         underflow.textContent = "Queue underflow!!"; // Show underflow message if queue is empty
//     } else {
//         underflow.textContent = ""; // Clear underflow message if queue is not empty
//     }
// }

// // Select DOM elements for UI updates
// const topBox = document.querySelector('.sec1 .box');
// const lastPushedBox = document.querySelector('.sec2 .box');
// const lastPoppedBox = document.querySelector('.sec3 .box');
// const stackSizeBox = document.querySelector('.sec4 .box');



let queue = [];
let address = 1000; // Starting address
let last_deq = -1; // Track the last dequeued item
let dequeueAttempted = false; // Track if a dequeue was attempted on an empty queue

function enqueue() {
    const inputValue = document.getElementById('inputValue').value;
    if (inputValue) {
        queue.push({ value: inputValue, address: address++ });
        displayQueue();
        document.getElementById('inputValue').value = '';
    }
    updateUI(); // Update UI after enqueuing
}

function dequeue() {
    if (queue.length > 0) {
        last_deq = queue.shift().value; // Dequeue and store the value
        dequeueAttempted = false; // Reset dequeueAttempted since the queue is not empty
        dequeueAnimation();
    } else {
        last_deq = -1; // Reset last_deq if queue is empty
        dequeueAttempted = true; // Set dequeueAttempted to true since a dequeue was attempted on an empty queue
    }
    updateUI(); // Update UI after dequeuing
}

function reset() {
    queue = [];
    address = 1000; // Reset address
    last_deq = -1; // Reset last_deq
    dequeueAttempted = false; // Reset dequeueAttempted
    displayQueue();
    updateUI(); // Ensure UI updates after reset
}

function displayQueue() {
    const queueContainer = document.getElementById('queue');
    queueContainer.innerHTML = '';
    queue.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'queue-item';
        div.innerHTML = `${item.value} <span class="node-address">[${item.address}]</span>`;
        queueContainer.appendChild(div);

        // Show animation
        setTimeout(() => {
            div.classList.add('show');
        }, index * 100);
    });
}

// Add dequeue animation
function dequeueAnimation() {
    const queueContainer = document.getElementById('queue');
    const queueItems = queueContainer.getElementsByClassName('queue-item');
    if (queueItems.length > 0) {
        const firstItem = queueItems[0];
        firstItem.classList.add('dequeue');
        setTimeout(() => {
            firstItem.remove();
        }, 300);
    }
}

function updateUI() {
    // Update the front of the queue
    if (queue.length > 0) {
        topBox.textContent = queue[0].value; // Front of the queue
    } else {
        topBox.textContent = "Empty";
    }

    // Update last enqueued item
    if (queue.length > 0) {
        lastPushedBox.textContent = queue[queue.length - 1].value;
    } else {
        lastPushedBox.textContent = "None";
    }

    // Update last dequeued item
    if (last_deq !== -1) {
        lastPoppedBox.textContent = last_deq;
    } else {
        lastPoppedBox.textContent = "None";
    }

    // Update queue size
    stackSizeBox.textContent = queue.length;

    // Underflow check and message
    const underflow = document.getElementsByClassName("underflow")[0];
    underflow.style.color="red"
    underflow.style.fontSize="2.5em"
    if (queue.length === 0 && dequeueAttempted) {
        underflow.textContent = "Queue underflow!!"; // Show underflow message if queue is empty and a dequeue was attempted
    } else {
        underflow.textContent = ""; // Clear underflow message otherwise
    }
}

// Select DOM elements for UI updates
const topBox = document.querySelector('.sec1 .box');
const lastPushedBox = document.querySelector('.sec2 .box');
const lastPoppedBox = document.querySelector('.sec3 .box');
const stackSizeBox = document.querySelector('.sec4 .box');