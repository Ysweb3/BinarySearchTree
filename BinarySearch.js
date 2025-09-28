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
function orderNodes(root){
    if(root == null){return null};
    console.log(root);
    orderNodes(root.left);
    orderNodes(root.right);
}

const arr = [1, 2, 3, 4,2,3,56,2];
const root = BinarySearchArray(arr,0,arr.length -1);
console.log(orderNodes(root));

