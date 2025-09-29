class Node{
    constructor(data){
        this.data = data;
        this.left = null;
        this.right = null;
    }

}
 function BinarySearchArray(arr,start,end) {

    if(start>end){return null;}//return statement to end the loop

    let mid = Math.floor((start+end)/2);

    let node = new Node(arr[mid]);

    node.left = BinarySearchArray(arr,start,mid-1);
    node.right = BinarySearchArray(arr,mid+1,end);

    return node;
}
function insertNode(node,value){
    if(node === null){return new Node(value)};

    if(node.data == value){return node};
    
    if(node.data > value){
        node.left = insertNode(node.left,value);
    }
    else if (node.data < value){
        node.right = insertNode(node.right,value);
    }

    return node;
}

function find(node,value){
    if(node == null){return null};
    if(node.data == value){return node.data};
    if(node.data < value){return find(node.right,value)}

    return find(node.left,value);
}


function orderNodes(node){
    if(node == null){return null};
    console.log(node);
    orderNodes(node.left);
    orderNodes(node.right);
}

//helper function
prettyPrintTree = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrintTree(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.left !== null) {
    prettyPrintTree(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};


const arr = [ 3, 4,5,6,8];

const node = BinarySearchArray(arr,0,arr.length -1);
// insertNode(node,7);
// insertNode(node,2);
// insertNode(node,1)


prettyPrintTree(node);
console.log(find(node,3))
