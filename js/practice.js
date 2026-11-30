// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
// Greeting with name and city variables
const myName = "Adam";
const city = "Mississauga";
let visits = 0;
visits = visits + 1;
show(`Hello, ${myName} from ${city}. Visits: ${visits}`);

// Task 2: Function and if (ticketLabel)
// Returns a ticket type based on age
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  }
  return "Senior";
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of places
// Shows the count, the last place, then every place with a for...of loop
const places = ["Mississauga", "Toronto", "Scarborough", "Brampton", "Oakville"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(place);
}

// Task 4: Array of objects
// Loops through the menu and shows each item's title and price
const menu = [
  { title: "Latte", category: "Hot Drinks", price: 4 },
  { title: "Coffee", category: "Hot Drinks", price: 3 },
  { title: "Tea", category: "Hot Drinks", price: 2 },
  { title: "Smoothie", category: "Cold Drinks", price: 5 }
];
for (const item of menu) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Function with a loop (totalPrice)
// Adds up the price of every object in the array
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price;
  }
  return total;
}

show(`Total price: $${totalPrice(menu)}`);
