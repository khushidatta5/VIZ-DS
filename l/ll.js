let linkedList = [];
let address = 1000;
let used_addresses = []

const get_new_address = ()=>{
    let loc =  Math.floor(Math.random()*5000-1000+1)
    if (loc<0){
        loc = loc*-1
    }
    return loc
}

function addNode() {
    const inputValue = document.getElementById('inputValue').value;
    if (inputValue) {
        linkedList.push({ value: inputValue, address: 0 });
        if(linkedList.length > 1){
            address = get_new_address()
            while (used_addresses.includes(address)){
                address = get_new_address()
            }
            used_addresses.push(address)
            linkedList[linkedList.length-2].address = address
            for(i=0; i<used_addresses.length-1; i++){
                linkedList[i].address = used_addresses[i]
            }
        }  
        displayLinkedList();
        document.getElementById('inputValue').value = '';
    }
}

// function deleteNode() {
//     let deleteValue = document.getElementById('deleteValue').value;
//     if (deleteValue) {
//         deleteValue = parseInt(deleteValue, 10)
//         // linkedList = linkedList.filter(node => node.value != deleteValue);
//         let trashed_node_address = null
//         let ll_data = []
//         linkedList.map((obj)=>{ll_data.push(parseInt(obj.value))})
//         while(ll_data.includes(deleteValue)){
//             let index = ll_data.indexOf(deleteValue)
//             trashed_node_address = linkedList[index].address
//             if(linkedList.length > index){
//                 linkedList[index-1].address = trashed_node_address
//             }
//             linkedList.splice(index, 1)
//             ll_data = []
//             linkedList.map((obj)=>{ll_data.push(parseInt(obj.value))})
//         }
//         used_addresses = []
//         for(let i = 0; i<linkedList.length-1; i++){
//             used_addresses.push(linkedList[i].address)
//         }
//         if(linkedList.length>1)
//             linkedList[linkedList.length-1].address = 0
//         displayLinkedList();
//         document.getElementById('deleteValue').value = '';
//     }
// }
function deleteNode() {
    let deleteValue = document.getElementById('deleteValue').value;
    if (deleteValue) {
        deleteValue = parseInt(deleteValue, 10);
        let trashed_node_address = null;
        let ll_data = [];
        linkedList.map((obj) => { ll_data.push(parseInt(obj.value)); });

        while (ll_data.includes(deleteValue)) {
            let index = ll_data.indexOf(deleteValue);
            trashed_node_address = linkedList[index].address;

            // Update previous node's address only if it's not the first node
            if (index > 0) {
                linkedList[index - 1].address = trashed_node_address;
            }

            // Remove the node
            linkedList.splice(index, 1);

            // Refresh ll_data
            ll_data = [];
            linkedList.map((obj) => { ll_data.push(parseInt(obj.value)); });
        }

        // Update used addresses
        used_addresses = [];
        for (let i = 0; i < linkedList.length - 1; i++) {
            used_addresses.push(linkedList[i].address);
        }

        if (linkedList.length > 1)
            linkedList[linkedList.length - 1].address = 0;

        displayLinkedList();
        document.getElementById('deleteValue').value = '';
    }
}


function reset() {
    linkedList = [];
    address = 1000; // Reset address
    displayLinkedList();
}

function displayLinkedList() {
    const linkedListContainer = document.getElementById('linkedList');
    linkedListContainer.innerHTML = '';
    linkedList.forEach((node, index) => {
        const nodeDiv = document.createElement('div');
        nodeDiv.className = 'node';

        const valueDiv = document.createElement('div');
        valueDiv.className = 'node-value';
        valueDiv.innerHTML = ` <span class="node-content node-data"> ${node.value}</span> <span class="node-content node-address">${node.address == 0 ? 'null' : `${node.address}`}</span>`;
        nodeDiv.appendChild(valueDiv);

        if (index < linkedList.length - 1) {
            const arrowDiv = document.createElement('div');
            arrowDiv.className = 'node-arrow';
            nodeDiv.appendChild(arrowDiv);
        }

        linkedListContainer.appendChild(nodeDiv);

        // Add animation
        setTimeout(() => {
            valueDiv.classList.add('add');
        }, 100);
    });
}
