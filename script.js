//  Find the Prime Factorization (Return as an Array)

// function primeFactorization(n) {
//   let factors = [];

//   for (let i = 2; i * i <= n; i++) {
//     while (n % i === 0) {
//       factors.push(i);
//       n = n / i;
//     }
//   }

//   if (n > 1) {
//     factors.push(n);
//   }

//   return factors;
// }

// console.log(primeFactorization(84));

// *******************************************************************************************************

// Factorization in Exponent Form

// function factorExponentForm(n) {
//   let result = "";
//   let count;

//   for (let i = 2; i * i <= n; i++) {
//     count = 0;

//     while (n % i === 0) {
//       count++;
//       n = n / i;
//     }

//     if (count > 0) {
//       result += i + "^" + count + " × ";
//     }
//   }

//   if (n > 1) {
//     result += n + "^1 × ";
//   }

//   return result.slice(0, -3); 
// }

// console.log(factorExponentForm(360));

// *******************************************************************************************************

// Distinct Prime Factor Count

// function countDistinctPrimeFactors(n) {
//   let count = 0;

//   for (let i = 2; i * i <= n; i++) {
//     if (n % i === 0) {
//       count++;
//       while (n % i === 0) {
//         n = n / i;
//       }
//     }
//   }

//   if (n > 1) count++;

//   return count;
// }

// console.log(countDistinctPrimeFactors(100));

// *******************************************************************************************************