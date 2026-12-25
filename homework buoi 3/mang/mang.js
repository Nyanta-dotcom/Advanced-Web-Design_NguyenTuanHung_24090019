let mang = [3, 7, 2, 8, 10];
let S = 0;
let SC = 0;
let SL = 0;

for (let i = 0; i < mang.length; i++) {
    S = S + mang[i];
    if (mang[i] % 2 == 0) {
        SC = SC + mang[i];
    } else {
        SL = SL + mang[i];
    }
}

console.log("S =", S);
console.log("SC =", SC);
console.log("SL =", SL);
