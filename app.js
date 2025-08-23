
// === STATE ===
//this object holds everything the app knows:
//numbers waiting to be sorted, sorted odd/even numbners
// the sort order ( "asc")
// single source of truth
let state = {
  numberBank: [],
  odd: [],
  even: [],
  sortOrder: "asc" // or "desc"
};

// === HELPER FUNCTIONS ===
//checks if number is even num % 2 === 0)
function isEven(num) {
  return num % 2 === 0;
}


//sorts an array based on the current sort order
function sortNumbers(arr, order = "asc") {
  return arr.slice().sort((a, b) => order === "asc" ? a - b : b - a);
}

// === STATE MANIPULATION ===
// adds a number to state.numberBank
function addNumber(num) {
  if (!isNaN(num)) {
    state.numberBank.push(Number(num));
    render();
  }
}


//splits a comma- seperrated string into numbers and adds them all
function addMultipleNumbers(str) {
  const nums = str.split(",").map(n => parseInt(n.trim())).filter(n => !isNaN(n));
  state.numberBank.push(...nums);
  render();
}


// moves the first number in numberBank to either odd or even depending on its value
function sortOne() {
  if (state.numberBank.length === 0) return;
  const num = state.numberBank.shift();
  if (isEven(num)) {
    state.even.push(num);
  } else {
    state.odd.push(num);
  }
  render();
}


//keeps calling sortOne() until the bank is empty
function sortAll() {
  while (state.numberBank.length > 0) {
    sortOne();
  }
}


//Updates stat.sortOrder and triggers re-render
function sortByOrder(order) {
  state.sortOrder = order;
  render();
}

// === COMPONENTS ===
function createInputForm() {
  const form = document.createElement("form");

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = " ";

  const addBtn = document.createElement("button");
  addBtn.textContent = "Add number";
  addBtn.type = "submit";

  const randomBtn = document.createElement("button");
  randomBtn.textContent = "Random number";
  randomBtn.type = "button";

  form.appendChild(input);
  form.appendChild(addBtn);
  form.appendChild(randomBtn);

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (input.value.includes(",")) {
      addMultipleNumbers(input.value);
    } else {
      addNumber(parseInt(input.value));
    }
    input.value = "";
  });

  randomBtn.addEventListener("click", () => {
    const randomNum = Math.floor(Math.random() * 100);
    addNumber(randomNum);
  });

  return form;
}

function createSortButtons() {
  const div = document.createElement("div");

  const sortOneBtn = document.createElement("button");
  sortOneBtn.textContent = "Sort 1";
  sortOneBtn.addEventListener("click", sortOne);

  const sortAllBtn = document.createElement("button");
  sortAllBtn.textContent = "Sort All";
  sortAllBtn.addEventListener("click", sortAll);

  const orderSelect = document.createElement("select");
  const ascOption = document.createElement("option");
  ascOption.value = "asc";
  ascOption.text = "Ascending";

  const descOption = document.createElement("option");
  descOption.value = "desc";
  descOption.text = "Descending";

  orderSelect.appendChild(ascOption);
  orderSelect.appendChild(descOption);

  orderSelect.value = state.sortOrder;
  orderSelect.addEventListener("change", e => {
    sortByOrder(e.target.value);
  });

  div.appendChild(sortOneBtn);
  div.appendChild(sortAllBtn);
  div.appendChild(orderSelect);

  return div;
}

function createList(title, numbers) {
  const div = document.createElement("div");
  const heading = document.createElement("h3");
  heading.textContent = title;

  const list = document.createElement("ul");
  const sorted = sortNumbers(numbers, state.sortOrder);

  sorted.forEach(num => {
    const li = document.createElement("li");
    li.textContent = num;
    list.appendChild(li);
  });

  div.appendChild(heading);
  div.appendChild(list);
  return div;
}

// === RENDER FUNCTION ===
//the most important part -- it makes the UI match the state
function render() {
  document.body.innerHTML = ""; // Clear entire page

  document.body.appendChild(createInputForm());
  document.body.appendChild(createSortButtons());
  document.body.appendChild(createList("Add a Number to the Bank", state.numberBank));
  document.body.appendChild(createList("Odd Numbers", state.odd));
  document.body.appendChild(createList("Even Numbers", state.even));
}

// === INITIAL RENDER ===
render();