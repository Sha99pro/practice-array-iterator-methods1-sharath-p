//Task 1
let cities = ["New York", "New Jersey", "Minnesota", "Missouri", "Salt Lake City"];  //create an array of five different cities
cities.forEach(city => {
    console.log(city.toUpperCase());                 //Use forEach() to log each city in uppercase
});
/*Expected output in console is:
New York
New Jersey
Minnesota
Missouri
Salt Lake City
*/

//Task 2
let numbers = [1, 2, 3, 4, 5];       //Create an array with five numbers
let squares = numbers.map(number => number * number);       // Use .map() to map all the elements in the array
console.log(squares);
//Expected output is:[1, 4, 9, 16, 25]


//Task 3
let scores = [85, 42, 90, 75, 30, 100]; 
let highScores = scores.filter(score => score >= 80);     // Use .filter() to filter the elements in the array which are greater than or equal to 80
console.log(highScores);
//Expected output is: [ 85, 90, 100 ]

//Task 4
let favoriteFoods = ["Mutton Biryani", "Dosa", "Kulfi", "Fried Salmon", "Omlette", "Chicken Curry"];
let lengthyFoodName = favoriteFoods.find(food => food.length > 4);
let lengthyfoodIndex = favoriteFoods.findIndex(food => food.length > 4);
console.log("Lengthy food name is: ", lengthyFoodName);
console.log("Lengthy food index is: ", lengthyfoodIndex);
// Expected output is
//Mutton Biryani
//0


//Task 5
let temperatures = [90, 85, 75, 100, 67];
let anyHighTemp = temperatures.some(temperature => temperature > 90);
let allAboveFifty = temperatures.every(temperature => temperature > 50);
console.log([anyHighTemp, allAboveFifty]);
//Expected output : [ true, true ]

//Task 6
let budget = 200;
let prices = [65, 25, 35, 50];
let remainBudget = prices.reduce((remain, price) => {
    return remain - price;
}, budget);
if(remainBudget >= 0){
    console.log("These items fit within your budget");
}else{
    console.log("Doesnot fit within your budget");
}
//Expected output is: These items fit within your budget










