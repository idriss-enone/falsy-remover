function bouncer(arr) {
  let result = [];  
  //let j=0;     //si ceci est activer, desactiver la ligne 6 et active 7 et 8
  for (let i = 0; i < arr.length; i++) {
    if(Boolean(arr[i])){
        result.push(arr[i]); // ou result[result.length] = arr[i];
        //result[j] = arr[i];
        // j++;
    }
    
  }
  return result;         
}

console.log(bouncer([false, null, 0, NaN, undefined, ""]));
console.log(bouncer([7, "ate", "", false, 9]));
console.log(bouncer(["a", "b", "c"]));


/**
 * function bouncer(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (
      arr[i] !== false &&
      arr[i] !== null &&
      arr[i] !== 0 &&
      arr[i] !== "" &&
      arr[i] !== undefined &&
      !Number.isNaN(arr[i])
    ) {
      result.push(arr[i]);
    }
  }

  return result;
}

 */



/**
 * function bouncer(arr) {
  let result = [];
  let i = 0;

  do {
    if (arr[i]) {
      result.push(arr[i]);
    }
    i++;
  } while (i < arr.length);

  return result;
}

 */


/**
 * function bouncer(arr) {
  let result = [];
  let i = 0;

  while (i < arr.length) {
    arr[i] ? result[result.length] = arr[i] : null;
    i++;
  }

  return result;
}

 */


/**
 * function bouncer(arr) {
  let result = [];
  let temp = arr.slice(); // Copier le tableau pour ne pas le modifier

  while (temp.length > 0) {
    let value = temp.shift(); // Retire le premier élément
    if (value) {
      result.push(value); // Ajoute uniquement les valeurs truthy
    }
  }

  return result;
}

 */


/**
 * function bouncer(arr) {
  let result = [];
  let temp = arr.slice(); // Copier le tableau original

  for (let i = 0; i < arr.length; i++) {
    let value = temp.shift(); // Retire le premier élément
    if (value) {
      result.push(value); // Ajoute uniquement les valeurs truthy
    }
  }

  return result;
}

 */


/**
 * function bouncer(arr) {
  let temp = arr.slice(); // Copier le tableau original
  let result = [];

  for (let i = 0; i < temp.length; ) {
    if (temp[i]) {
      result.push(temp[i]);
      i++; // passer à l'élément suivant
    } else {
      temp.splice(i, 1); // retire l'élément falsy sans incrémenter i
    }
  }

  return result;
}

 */


/**
 * function bouncer(arr) {
  for (let i = 0; i < arr.length; ) {
    if (!arr[i]) {
      arr.splice(i, 1); // supprime l'élément falsy
    } else {
      i++; // passe à l'élément suivant seulement si on n'a pas supprimé
    }
  }
  return arr;
}
 */


/**
 * function bouncer(arr) {
  let i = 0;
  while (i < arr.length) {
    if (!arr[i]) {
      arr.splice(i, 1); // supprime l'élément falsy
      // pas besoin d'incrémenter i, car le prochain élément prend sa place
    } else {
      i++; // passe à l'élément suivant
    }
  }
  return arr;
}

 */

/**
 * function bouncer (arr){
  const copyArr = arr.slice();
  for(let i = copyArr.length - 1 ; i >= 0  ; i--){
    if(!Boolean(arr[i])){
      copyArr.splice(i,1);
    }
  }
  return copyArr;
}
 */