/* ============================================================
   YAHAN SE SAB KUCH CHANGE KAREIN
   " " ke andar wali cheez badlein, save karein, page refresh karein.
   ============================================================ */

const SHOP = {
  name: "Shirt Store",             // brand ka naam
  currency: "Rs",
  whatsapp: "",                   // e.g. "923001234567" (+ aur space ke baghair). Khali ho to order button band rehta hai
  email: "hello@example.com",
  address: "Your shop address, your city",
  customPrice: 2990,              // customer ke apne design wali shirt ki qeemat
  animation: "on",                // "on" = hamesha chale, "auto" = jis ne device par animation band ki ho us ke liye kam ho jaye
};

/* ------------------------------------------------------------
   SHIRTS: nayi shirt ke liye poora { ... }, block copy karein.
   word    : peechay bara lafz (4 se 7 huroof sab se achhe)
   color   : shirt ka rang        bg    : screen ka rang
   ink     : print ka rang        ink2  : print ka doosra rang
   print   : "stack" "sun" "waves" "dots" "stripes" "small"
   says    : shirt par likha lafz
   sleeve  : "short" ya "long"
   image   : apna design shirt par: "images/logo.png" (baghair background PNG).
             Is ke liye site START.bat se kholein.
   ------------------------------------------------------------ */
const SHIRTS = [
  { name: "Heat Tee", word: "HEAT", price: 2490, text: "Stacked type, front and back.", sizes: ["S", "M", "L", "XL"],
    color: "#d8291b", bg: "#ec3a26", ink: "#fff4e4", ink2: "#ffb199", print: "stack", says: "HEAT", sleeve: "short", image: "" },
  { name: "Tide Long Sleeve", word: "TIDE", price: 3290, text: "Rolling lines across the chest.", sizes: ["S", "M", "L", "XL"],
    color: "#1b3fbf", bg: "#2550e0", ink: "#d9f1ff", ink2: "#7db8ff", print: "waves", says: "TIDE", sleeve: "long", image: "" },
  { name: "Sunday Tee", word: "SUNDAY", price: 2490, text: "A big low sun for slow mornings.", sizes: ["S", "M", "L", "XL"],
    color: "#f3f0ea", bg: "#ffbe1a", ink: "#ea4a1f", ink2: "#f59a1c", print: "sun", says: "SUNDAY", sleeve: "short", image: "" },
  { name: "Night Shift Tee", word: "NIGHT", price: 2690, text: "Black cotton, one small chest mark.", sizes: ["M", "L", "XL"],
    color: "#1d1e23", bg: "#30323b", ink: "#f4f4f4", ink2: "#8f93a3", print: "small", says: "NIGHT", sleeve: "short", image: "" },
  { name: "Bloom Tee", word: "BLOOM", price: 2490, text: "Growing dots, soft pink cotton.", sizes: ["S", "M", "L", "XL"],
    color: "#f2a0ba", bg: "#f7b4c9", ink: "#a3123f", ink2: "#d93a6a", print: "dots", says: "BLOOM", sleeve: "short", image: "" },
  { name: "Harbour Long Sleeve", word: "HARBOUR", price: 3490, text: "Woven stripes all the way round.", sizes: ["S", "M", "L"],
    color: "#f1eee6", bg: "#7fb9dd", ink: "#17325c", ink2: "#17325c", print: "stripes", says: "", sleeve: "long", image: "" },
];

/* "Design your own" section ke rang: [rang, rang ka naam]. Naya rang add karne ke liye aik aur ["#......", "Name"], likhein */
const COLORS = [
  ["#f3f1ec", "White"], ["#1d1e23", "Black"], ["#6d717c", "Grey"], ["#d8291b", "Red"], ["#6b1530", "Maroon"], ["#e8641b", "Orange"],
  ["#f0b417", "Yellow"], ["#e9d9b8", "Cream"], ["#7ab53a", "Lime"], ["#0f6b46", "Green"], ["#13a08f", "Teal"], ["#8fc7ee", "Sky"],
  ["#1b3fbf", "Blue"], ["#14264d", "Navy"], ["#5a2c91", "Purple"], ["#f2a0ba", "Pink"],
];
