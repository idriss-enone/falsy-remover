function bouncer(arr) {
  let result = [];       
  for (let i = 0; i < arr.length; i++) {
    if(Boolean(arr[i])){
        result.push(arr[i]);
    }
  }
  return result;         
}

console.log(bouncer([false, null, 0, NaN, undefined, ""]));
console.log(bouncer([7, "ate", "", false, 9]));
console.log(bouncer(["a", "b", "c"]));
