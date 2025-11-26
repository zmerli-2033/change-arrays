// =======================================
// Liste des inscriptions
// =======================================
const inscriptions = [
    { id: 10, nom: 'Rami', filiere: 'DEV' },
    { id: 11, nom: 'Arij', filiere: 'DEV' },
    { id: 12, nom: 'Mohamed', filiere: 'DEV' },
    { id: 13, nom: 'Meriam', filiere: 'DEV' }
];


// =======================================
// Insérer dans un Array avec splice (modifie le tableau)
// =======================================
const months = ['Jan', 'March', 'April', 'June'];
months.splice(1, 0, 'Feb'); // insert 'Feb' à l'index 1
console.log("Months après insertion splice :", months); 
// ["Jan", "Feb", "March", "April", "June"]

months.splice(4, 1, 'May'); // remplace un élément à l'index 4
console.log("Months après remplacement splice :", months); 
// ["Jan", "Feb", "March", "April", "May"]


// =======================================
// Injecter un élément avec une pure fonction
// =======================================
let dontMutateInjection = [6, 7, 8];

function pureInject(index, newValue) {
    return [
        ...dontMutateInjection.slice(0, index),
        newValue,
        ...dontMutateInjection.slice(index)
    ];
}

console.log('----------------');
console.log("pureInject(1,10) =", pureInject(1, 10)); // [6,10,7,8]
console.log("dontMutateInjection reste inchangé =", dontMutateInjection); // [6,7,8]


// =======================================
// Supprimer un élément d’un Array avec pure fonction
// =======================================
function pureDeleteFonction(id) {
    return [...inscriptions.filter(ins => ins.id !== id)];
}

let deleteInscriptions = pureDeleteFonction(12);
console.log('----pureDeleteFonction-------');
console.log("deleteInscriptions =", deleteInscriptions);
console.log("inscriptions reste inchangé =", inscriptions);


// =======================================
// Modifier un élément d’un Array (pure function)
// =======================================
const notes = [
    { id: 10, module: 'Algorithme', note: 15 },
    { id: 10, module: 'POO', note: 17 },
    { id: 11, module: 'Algorithme', note: 16 },
    { id: 11, module: 'POO', note: 14 }
];

function pureUpdateNote(id, module, note) {
    const updatedNotes = [
        ...notes.filter(n => !(n.id === id && n.module === module)),
        { id: id, module: module, note: note }
    ];
    return updatedNotes;
}

console.log("----pureUpdateNote-------");
console.log("pureUpdateNote(10,'POO',18) =", pureUpdateNote(10, 'POO', 18));
console.log("notes reste inchangé =", notes);


// =======================================
// Changer un objet avec pure fonction
// =======================================
let personne = { id: 10, nom: 'Rami' };

// Version avec spread operator
function addAge(age) {
    return { ...personne, age: age };
}

console.log('changer personne avec spread :', addAge(33));
console.log('personne reste inchangé :', personne);

// Version avec Object.assign
function addAgeAssign(age) {
    return Object.assign({}, personne, { age: age });
}

console.log('changer personne avec Object.assign :', addAgeAssign(33));
console.log('personne reste inchangé :', personne);
