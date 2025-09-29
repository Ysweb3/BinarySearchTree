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
function insert(node,value){
    if(node === null){return new Node(value)};

    if(node.data == value){return node};
    
    if(node.data > value){
        node.left = insert(node.left,value);
    }
    else if (node.data < value){
        node.right = insert(node.right,value);
    }

    return node;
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
insert(node,7);
insert(node,2);
insert(node,1)


prettyPrintTree(node);
