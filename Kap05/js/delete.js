const kd = new Kunde("Meier", "Frank", 52, "männlich");

console.log(kd.vorname);
kd.haarfarbe = "Blond";
console.log(kd.haarfarbe);

console.log(kd);
delete kd.haarfarbe;
console.log(kd);
// delete funktioniert , es wird aber davon abgeraten
// alternativer Weg 
kd.haarfarbe = undefined;
console.log(kd);

console.logi(kd.haarfarbe);

const kd2 = new Kunde("Sarau", "Roro", 25, "weiblich");

console.log(kd2);