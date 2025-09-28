class Node {
    left = null;
    right = null;
    constructor(value) {
        this.value = value;
    }
}
class BST {
    root = null;
    insert(value) {
           this.root = this.#insert(this.root,value)
    }
    #insert(node,value) {
        if(!node) return new Node(value);
        if(value > node.value) {
                node.right = this.#insert(node.right,value);  
        } else if( value < node.value) {
                node.left = this.#insert(node.left,value);
        }
        return node;
    }
    
    getMin(node = this.root) {
        if(!node.left) return node.value; 
        return this.getMin(node.left);
    }

    getMax(node = this.root) {
        if(!this.root) return null;
        if(!node.right) return node.value;
        return this.getMax(node.right)
    }
    inorder(node = this.root) {
        if(!node) return;
        this.inorder(node.left);
        console.log(node.value);
        this.inorder(node.right)

    } 
    preOrder(node = this.root) {
          if(!node) return;
          console.log(node.value);
          this.preOrder(node.left);
          this.preOrder(node.right);

    }

    postOrder(node = this.root) {
          if(!node) return;
          this.postOrder(node.left);
          this.postOrder(node.right);
          console.log(node.value);
         
    }
}
const bst = new BST();
bst.insert(10);
bst.insert(5);
bst.insert(15);
bst.insert(2);
bst.insert(7);
bst.preOrder();
bst.inorder();
bst.postOrder();
console.log(bst.getMin()); 
console.log(bst.getMax());
