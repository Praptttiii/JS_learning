// hoisting means moving variable and function declarations to the top of their scope (before the code executes).
// while excuting js code it creates two scopes  memory allocation and global execution context 

getName()      
console.log(x)

function getName(){
    console.log('prapti')
}

var x=10
console.log(x)
