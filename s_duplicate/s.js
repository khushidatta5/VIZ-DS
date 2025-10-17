let queue = [];
let address = 1000; // Starting address

function push() {
    const inputValue = document.getElementById('inputValue').value;
    if (inputValue) {
        queue.push({ value: inputValue, address: address++ });
        displayStack();
        document.getElementById('inputValue').value = '';
    }
    updateUI();
}

// function pop() {
//     if (stack.length > 0) {
//         stack.pop();
//         displayStack();
//     }
//     else{
//         alert("Stack Underflow");
//     }
// }

function reset() {
    queue = [];
    address = 1000; // Reset address
    displayStack();
}

function displayStack() {
    const stackContainer = document.getElementById('stack');
    stackContainer.innerHTML = '';
    queue.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'stack-item';
        div.innerHTML = `<span class="stack-address">${item.address}</span><span>${item.value}</span>`;
        stackContainer.appendChild(div);

        // Show animation
        setTimeout(() => {
            div.classList.add('show');
        }, index * 100);
    });
}

// Add pop animation
function popAnimation() {
    const stackContainer = document.getElementById('stack');
    const stackItems = stackContainer.getElementsByClassName('stack-item');
    if (stackItems.length > 0) {
        const lastItem = stackItems[stackItems.length - 1];
        lastItem.classList.add('pop');
        setTimeout(() => {
            lastItem.remove();
        }, 300);
    }
}

// Update pop function to include animation
let last_poped = 0;
function pop() {
    if (queue.length > 0) {
        last_poped = queue.pop().value;
        popAnimation();
    }
    updateUI();
}

const topBox = document.querySelector('.sec1 .box');
const lastPushedBox = document.querySelector('.sec2 .box');
const lastPoppedBox = document.querySelector('.sec3 .box');
const stackSizeBox = document.querySelector('.sec4 .box');


// Function to update the UI based on the current stack state
function updateUI(){
    // Update the top of the stack
    if (queue.length > 0) {
        topBox.textContent = queue[queue.length - 1].value;
        console.log(queue[queue.length - 1], 'hi')
    } else {
        topBox.textContent = "Empty";
    }

    // Update last pushed item
    if (queue.length > 0) {
        lastPushedBox.textContent = queue[queue.length - 1].value;
    } else {
        lastPushedBox.textContent = "None";
    }

    // Update last popped item
    if (last_poped != 0) {
        lastPoppedBox.textContent = last_poped;
    } else {
        lastPoppedBox.textContent = "None";
    }

    // Update stack size
    stackSizeBox.textContent = queue.length;
}

