//  Q1 
let q1_num1 = 5;
console.log(q1_num1);

let q1_num2 = 10;
console.log(q1_num2);


//  Q2 
let q2_num1 = 12;
if (q2_num1 % 3 === 0 && q2_num1 % 4 === 0) {
  console.log("Yes");
} else {
  console.log("No");
}

let q2_num2 = 9;
if (q2_num2 % 3 === 0 && q2_num2 % 4 === 0) {
  console.log("Yes");
} else {
  console.log("No");
}


//  Q3 
let q3_a1 = 3, q3_b1 = 5;
console.log(q3_a1 > q3_b1 ? q3_a1 : q3_b1);

let q3_a2 = 10, q3_b2 = 7;
console.log(q3_a2 > q3_b2 ? q3_a2 : q3_b2);


//  Q4 
let q4_num1 = -5;
console.log(q4_num1 >= 0 ? "positive" : "negative");

let q4_num2 = 10;
console.log(q4_num2 >= 0 ? "positive" : "negative");


//  Q5 
let q5_x1 = 7, q5_y1 = 8, q5_z1 = 5;
let q5_max1 = q5_x1, q5_min1 = q5_x1;
if (q5_y1 > q5_max1) q5_max1 = q5_y1;
if (q5_z1 > q5_max1) q5_max1 = q5_z1;
if (q5_y1 < q5_min1) q5_min1 = q5_y1;
if (q5_z1 < q5_min1) q5_min1 = q5_z1;
console.log("max element =", q5_max1);
console.log("min element =", q5_min1);

let q5_x2 = 3, q5_y2 = 6, q5_z2 = 9;
let q5_max2 = q5_x2, q5_min2 = q5_x2;
if (q5_y2 > q5_max2) q5_max2 = q5_y2;
if (q5_z2 > q5_max2) q5_max2 = q5_z2;
if (q5_y2 < q5_min2) q5_min2 = q5_y2;
if (q5_z2 < q5_min2) q5_min2 = q5_z2;
console.log("max element =", q5_max2);
console.log("min element =", q5_min2);


//  Q6 
let q6_num1 = 8;
console.log(q6_num1 % 2 === 0 ? "even" : "odd");

let q6_num2 = 7;
console.log(q6_num2 % 2 === 0 ? "even" : "odd");


//  Q7 
let q7_char1 = "O".toLowerCase();
console.log("aeiou".includes(q7_char1) ? "vowel" : "consonant");

let q7_char2 = "b";
console.log("aeiou".includes(q7_char2) ? "vowel" : "consonant");


//  Q8 
let q8_n = 5;
let q8_out = "";
for (let i = 1; i <= q8_n; i++) q8_out += i + " ";
console.log(q8_out);


//  Q9 
let q9_n = 5;
let q9_out = "";
for (let i = 1; i <= 12; i++) q9_out += (q9_n * i) + " ";
console.log(q9_out);


//  Q10 
let q10_n = 15;
let q10_out = "";
for (let i = 2; i <= q10_n; i += 2) q10_out += i + " ";
console.log(q10_out);


//  Q11 
let q11_base = 4, q11_power = 3;
let q11_res = 1;
for (let i = 0; i < q11_power; i++) q11_res *= q11_base;
console.log(q11_res);


//  Q12 
let q12_marks = [95, 76, 58, 90, 89];
let q12_total = 0;
for (let i = 0; i < q12_marks.length; i++) q12_total += q12_marks[i];
let q12_avg = q12_total / q12_marks.length;
let q12_percent = (q12_total / 500) * 100;
console.log("Total marks =", q12_total);
console.log("Average marks =", q12_avg);
console.log("Percentage =", q12_percent);


//  Q13 
let q13_month = 1;
if (q13_month === 2) console.log("28");
else if ([4, 6, 9, 11].includes(q13_month)) console.log("30");
else console.log("31");


//  Q14 
let q14_perc = 87;
let q14_grade;
if (q14_perc >= 90) q14_grade = "A";
else if (q14_perc >= 80) q14_grade = "B";
else if (q14_perc >= 70) q14_grade = "C";
else if (q14_perc >= 60) q14_grade = "D";
else if (q14_perc >= 40) q14_grade = "E";
else q14_grade = "F";
console.log("percentage =", q14_perc);
console.log("grade =", q14_grade);

//  Q15 
let q15_month = 2;
switch (q15_month) {
  case 2: console.log("28"); break;
  case 4: case 6: case 9: case 11: console.log("30"); break;
  default: console.log("31");
}

//  Q16 
let q16_char = "a";
switch (q16_char.toLowerCase()) {
  case "a": case "e": case "i": case "o": case "u":
    console.log("vowel"); break;
  default: console.log("consonant");
}

//  Q17 
let q17_a = 3, q17_b = 9;
switch (true) {
  case (q17_a > q17_b): console.log(q17_a); break;
  default: console.log(q17_b);
}

//  Q18 
let q18_num = 7;
switch (q18_num % 2) {
  case 0: console.log("even"); break;
  default: console.log("odd");
}

//  Q19 
let q19_num = -3;
switch (true) {
  case (q19_num > 0): console.log("positive"); break;
  case (q19_num < 0): console.log("negative"); break;
  default: console.log("zero");
}

// Q20
let q20_a = 10, q20_b = 5, op = "+";
switch (op) {
  case "+": console.log(q20_a + q20_b); break;
  case "-": console.log(q20_a - q20_b); break;
  case "*": console.log(q20_a * q20_b); break;
  case "/": console.log(q20_a / q20_b); break;
  default: console.log("invalid operator");
}