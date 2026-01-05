# Falsy Remover

## Objectif

Ce projet consiste à implémenter une fonction JavaScript qui supprime toutes les **valeurs falsy** d’un tableau.
En JavaScript, les valeurs falsy sont :
- `false`
- `0`
- `""` (chaîne vide)
- `null`
- `undefined`
- `NaN`


---

## Description du projet

`Bouncer` est une fonction JavaScript qui **filtre les valeurs "falsy" d’un tableau** et retourne un nouveau tableau contenant uniquement les valeurs "truthy".

Toutes les autres valeurs sont truthy et seront conservées dans le tableau retourné.

Ce projet contient plusieurs implémentations alternatives de la fonction `bouncer`, utilisant différentes techniques de boucle et manipulation de tableau (`for`, `while`, `do...while`, `splice`, `shift`, etc.).


---

## Fonction attendue

```js

function bouncer(arr)

```


## Fonctionnement

1. **Parcours du tableau**
  La fonction parcourt chaque élément du tableau avec une boucle (`for`, `while`, ou autre).
2. **Conversion en booléen**
  Chaque valeur est convertie en booléen avec `Boolean(val)` ou testée directement dans une condition.
3. **Filtrage**
  - Si la valeur est truthy → elle est ajoutée au tableau résultat.
  - Si la valeur est falsy → elle est ignorée.
4. **Retour du résultat **
La fonction retourne un **nouveau tableau** contenant uniquement les valeurs truthy, sans modifier le tableau original.
    


---


## Exemples 

```js

console.log(bouncer([false, null, 0, NaN, undefined, ""])); 
// → [] 
console.log(bouncer([7, "ate", "", false, 9])); 
// → [7, "ate", 9] 
console.log(bouncer(["a", "b", "c"])); 
// → ["a", "b", "c"]


```


## Compétences développées
  
À travers ce projet, les compétences suivantes ont été développées :


- Création et utilisation de fonctions
- Manipulation des tableaux (`push`, `splice`, `shift`)
- Utilisation des boucles (`for`, `while`, `do...while`)
- Conversion de valeurs en booléens (`Boolean()`)
- Respect des bonnes pratiques : ne pas modifier le tableau original


---

## Technologies utilisées

| Technologie | Description |
|--------------|-------------|
| **JavaScript (ES6+)** | Langage utilisé pour le script |
| **Node.js** | Environnement d’exécution |
| **VS Code** | Éditeur de code utilisé |

---

##  Lancer le projet

1. **Cloner le dépôt GitHub :**
   ```bash
   git clone https://github.com/idriss-enone/falsy-remover.git 

2. **Ouvrir le projet :**

  - Ouvrir le dossier dans **VS Code**.
  - Ouvrir le fichier `script.js`.

3. **Exécuter le code :**
    - Via la console du navigateur dans une page HTML liée au script ;
    - Ou via Node.js :
      ```bash
      node script.js

---

## Auteur

Projet réalisé par **Idriss Enone** dans le cadre d’un apprentissage en JavaScript.

---