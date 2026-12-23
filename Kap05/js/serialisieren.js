"use strict";

const datum = {
    jetzt: new Date(),
};

console.log(datum, typeof datum); // object
console.log(datum.jetzt, typeof datum.jetzt); // date-object
console.log("Eigenschaft 'jetzt': " + datum.jetzt, typeof datum.jetzt); // date-object formatiert

let datumString = JSON.stringify(datum);
console.log(datumString, typeof datumString);

let jetztRepro = JSON.parse(datumString);
console.log(jetztRepro, typeof jetztRepro);