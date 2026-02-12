var a = prompt("Matn kiriting");

if (a == a.toUpperCase()) {
  console.log(a.toLowerCase());
  alert(`${a}`);
} else if (a == a.toLowerCase()) {
  console.log(a.toUpperCase());
  alert(`${a}`);
}
if (a.length < 5) {
  alert("ILTIMOS KO'PROQ NARSA YOZING(5TADAN KO'P)");
}
