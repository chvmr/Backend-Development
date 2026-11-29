function multiply(callback){
    callback(5,4);
}
multiply(function(a,b){
    console.log(a * b);
});