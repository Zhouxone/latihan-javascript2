// const animals = ["cat", "deer", "dog", "xiaohui"]


// console.log(animals.length)
// for (let i = 0; i < animals.length; i++) {
//     console.log(i + 1, animals[i])
// }


// let xiaorin = "xin";


// console.log(xiaorin.length)
// for (let i = 0; i <= 4; i++) {
//     console.log("ouer:", i)
//     for (let j = 0; j <= xiaorin.length; j++)
//         console.log(" Inner:", xiaorin[j])
// }


const baris = [
    ["rin", "zhou", "xiaohui", "romeoxin"],
    ["xin", "hero", "big hero", "xiaolonhg"],
    ["heejoo", "songhyeskyu", "xihao", "rinaldy"],
];


// console.log(baris)
// for (let i = 0; i < 3; i++) {
//     console.log(`${i} ini adalah nomornya dan dibawahnya adalah namanya`)
//     for (let j = 0; j < baris.length; j++)
//         console.log(`ini adalah namanya ${baris[i][j]}`)



// }


// for (let i = 0; i < baris.length; i++) {
//     const row = baris[i];
//     console.log(`seat Row #${i + 1}`)
//     for (let j = 0; j < row.length; j++) {
//         console.log(row[j])
//     }
// }



// let num = 0;
// while (num < 10) {
//     console.log(num);
//     num++;
// }


// for (let num = 0; num < 10; num++) {
//     console.log(num)


// }


// const pas = "pass"


// let u = prompt("enter your pasword")
// while (u !== pas) {
//     u = prompt("enter lagi password kau ")
// }

// alert("passwordnya brnar")



// let input = prompt("he, say somthing")

// while (true) {
//     input = prompt(input);
//     if (input.toLowerCase === "stop") break;
// }

// alert("wow")


// for (let i = 0; i < 1000; i++) {
//     console.log(i);
//     if (i === 100) break;
// }


// let m = parseInt(prompt("Masukan nilai maksimal"))
// while (!m) {
//     m = parseInt(prompt("Masukan nilai maksimal "));
// }


// const t = Math.floor(Math.random() * m) + 1;

// console.log(t);



// let g = parseInt(prompt("ISI TEBAKAN PERTAMA KAMU"))

// while (parseInt(g) !== t) {
//     if (g > t) {
//         g = prompt("terlalu high TEBAK lagi")
//     } else {
//         g = prompt('terlalu rendah tebak lagi')
//     }


// }


// alert('selamat tebakan anda benar')


// const x = ["Rin", "xiaorin", "aowkowkdow"]

// for (let i = 0; i < x.length; i++) {
//     console.log(`xin ${x[i]}`);
// }


// for (let k of x) {
//     console.log(k)

// }

// for (let row of baris) {
//     for (let student of row) {
//         console.log(student)
//     }
// }



// const xc = {
//     olivia: 20,
//     weilong: 0,
//     xinjui: 9,
//     saorin: 10.
// }



// 

// let total = 0;
// let score = Object.values(xc);
// for (let m of score) {
//     total += m;
// }



// console.log(total / m.length)


// 


// function lempar() {
//     console.log(Math.floor(Math.random() * 6) + 1);
// }



// 


function jumlahkan(a, b) {


    if (typeof a !== "number" || typeof b !== "number") {
        return "bukan angka";
    }
    return a + b;
}

//     const k = a + b
//     return k
// }


// jumlahkan(1, 3)


// function

// let programing = "javascript"


// function typesafe() {
//     let programing = "TYPE SCRIPT"
// }


// console.log(programing)




// let tinggi = 9;
// if (tinggi > 5) {

//     var lebar = 10;

// }

// console.log(lebar)


// for (let index = 0; index < 10; index++) {
//     lebar = index
//     // console.log(indexnum)
// }

// console.log(lebar)


// 

// 


// function duakali(func) {
//     func();
//     func();

// }

// function lempardadu() {
//     const hasil = Math.floor(Math.random() * 6) + 1;
//     console.log(hasil)
// }

// duakali(lempardadu)



function hasilnya() {
    const x = Math.random()
    if (x > 0.10) {
        return function () {
            console.log("selamat angkanya lebih besar ")
        }
    } else {
        return function () {
            console.log("Maaf mungkin bisa coba lahgi ")
        }
    }
}


const mate = {
    perkalian: function (x, y) {
        return x * y
    }
}


// const pris = {
//     nama: "AIM",
//     hobi: "Mancing ikan",
//     kenalan: function () {
//         return `hi saya ${this.nama} hobis sayya ${this.hobi}`
//     }
// }




// pris.kenalan()

// console.log("awowkoawkow")try {
//     pris.kenalan()
// } catch {
//     console.log("error!!")
// }


// function teriak(msg) {
//     try {
//         console.log(msg.toUpperCase())
//     } catch (error) {
//         console.log(error)
//         console.log("masukkan tipe dat string")
//     }
// }



const angka = [1, 2, 3, 4, 5, 6, 7, 8, 9]

// function print(element) {
//     console.log(element)
// }


// angka.forEach(function (el) {
//     if (el % 2 == 0) {
//         console.log(el);
//     }
// })


const anime = [
    {
        title: "attack on titan",
        rating: 90,
    },


    {
        title: "Naruto",
        rating: 9,
    },


    {
        title: "xiaohhui",
        rating: 70,
    },
]


// anime.forEach(function (dataanime) {
//     console.log(`${dataanime.title} - ${dataanime.rating}/100`)
// })




// const angkaDoublle = angka.map(function (num) {
//     return num * 2


// });


// const nilai = anime.map(function (animes) {
//     return animes.title.toUpperCase();
// });



// const perpangkatan = (x) => {
//     return x * x
// }

// perpangkatan(5)

// const random = () => (
//     Math.floor(Math.random() * 100)
// );


// const add = (a, b) => a + b





// const interval = setInterval(() => {
//     console.log(Math.random());
// },
//     3000)

// const ganjil = angka.filter((n) => {
//     return n < 5 === 1
// });



const animebagus = anime.filter(anime => anime.rating > 85);

const animejudul = animebagus.map(anime => anime.title)


const examScore = [80, 85.77, 90, 93];

// let total = 0;

const total = examScore.reduce((total, score) => {
    return total + score;
});

// for (let score of eamScore) {
//     total += score
// }

const isGraduate = examScore.every((score) => score >= 75)


const subtotal = [1500, 2000, 4000, 19000, 32000]

// const total = subtotal.reduce((currenTotal, singleSubtotal){
//     return currenTotal + singleSubtotal
// })


// const person = {
//     firstname: "john",
//     lastname: "Doe",
//     fulname: () => {
//         console.log(this)
//         return `${this.firstname} ${this.lastname}`
//     },
//     panggilNanti: function () {
//         setTimeout(function () {
//             console.log(this.firstname);
//         }, 3000);
//     }

// };



// function lempardadu(sisi = 6) {
//     return Math.floor(Math.random() * sisi) + 1;

// }


// function sapa(name, msg) {
//     console.log(`${name} ${msg}`)
// }



const a = [1, 2, 3, 4]
const b = ["rin", "awdw", "ryan", "aodwdwd"]


// Math.max(angka);
// Math.max(...angka);



const campuran = [...a, ...b];




// const user = {
//     name: 'john',
//     email: "johndoe.com"
// }


// const userBaru = {
//     ...user,
//     id: 123,
//     password: "password"
// }



const sumALL = (...nums) => {
    return nums.reduce((total, el) => total + el)
};


const C = ["xiaorin", ",xiaohui", "xiaorin", "xxinrin"]

const pemenang = (gold, silver, medal, ...sisa) => {
    console.log(`medladiwn ${gold}`);
    console.log(`kncweikncwc ${silver}`);
    console.log(`cjlkacla ${medal}`);
    console.log(`sdasuiochwaoqiucf ${sisa}`)

}


const [gold, silver, bronze, ...perserta] = C;


// const usr = {
//     name: 'john',
//     email: "johndoe.com",
//     role: "admin"
// }
// const { name, email } = usr;


// const userAND = anime.map((anime) => {
//     return `${anime.title}`

// })



// array = [1, 2, 3]



// const hex = (r, g, b) => {
//     return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
// }


// const rgb = (r, g, b) => {
//     return `rgb(${r}, ${g}, ${b})`
// }


const hex = (r, g, b) => {
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

const rgb = (r, g, b) => {
    return `rgb(${r}, ${g}, ${b})`;
};



function covertColor(r, g, b) {
    const color = {};

    color.r = r;
    color.g = g;
    color.b = b;

    color.rgb = function () {
        return `rgb(${this.r}, ${g}, ${b})`;
    };
    color.hex = function () {
        const { r, g, b } = this;
        return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }
    return color;
}



// function Color(r, g, b) {
//     this.r = r;
//     this.g = g;
//     this.b = b;
// }

// Color.prototype.rgb = function () {
//     const { r, g, b } = this;
//     return `rgb(${this.r}, ${g}, ${b})`;

// }

// Color.prototype.hex = function () {
//     const { r, g, b } = this;
//     return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
// }


// Color.prototype.rgba = function (a = 1.0) {
//     const { r, g, b } = this;
//     return `rgba(${r}, ${g}, ${b} ,${a})`

// }


class Color {
    constructor(r, g, b, name) {
        this.r = r
        this.g = g
        this.b = b
        this.name = name;
        console.log("hi ini adalah prosesnya")
    }
    colorName() {
        console.log("the name is " + this.name)
    }
    rgb() {
        const { r, g, b } = this;
        return `rgb(${r}, ${g},${b})`
    }


    hex() {
        const { r, g, b } = this;
        return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }
}
