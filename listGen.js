document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("myForm");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const numElements = parseInt(document.getElementById("numElements").value);
    const listy = listGenerator(50, numElements);

    listDisplay(listy, numElements);

    const oldSubmit = form.querySelector('input[type="submit"]');
    if (oldSubmit) oldSubmit.remove();
    const label = document.querySelector('label[for="numElements"]');
    label.textContent = "The number of elements: ";
    const bubbleButton = document.createElement("button");
    bubbleButton.type = "button"; 
    bubbleButton.textContent = "Bubble Sort";
    bubbleButton.addEventListener("click", () => {
      bubblesort(listy);
    });

    const insertionButton = document.createElement("button");
    insertionButton.type = "button";
    insertionButton.textContent = "Insertion Sort";
    insertionButton.addEventListener("click", () => {
      insertionsort(listy);
    });

    const mergeButton = document.createElement("button");
    mergeButton.type = "button";
    mergeButton.textContent = "Merge Sort";
    mergeButton.addEventListener("click", () => {
      mergesort(listy);
    });

    form.appendChild(bubbleButton);
    form.appendChild(insertionButton);
    form.appendChild(mergeButton);
  });
});

function removeButtons() {
  const sortButtons = document.getElementById("sortButtons");
  sortButtons.style.display = "none";
  sortButtons.innerHTML = ''; 
}

function searchButton(elementArray) {
  const form = document.getElementById("myForm");

  form.innerHTML = '';

  const label = document.createElement('label');
  label.setAttribute('for', 'target');
  label.textContent = 'Enter which height you\'re looking for: ';
  form.appendChild(label);
  form.appendChild(document.createElement('br'));

  const input = document.createElement('input');
  input.type = 'text';
  input.id = 'target';
  input.name = 'target';
  input.value = '10';
  form.appendChild(input);
  form.appendChild(document.createElement('br'));
  form.appendChild(document.createElement('br'));

  const linearBtn = document.createElement('button');
  linearBtn.type = 'submit';
  linearBtn.name = 'action';
  linearBtn.value = 'Linear Search';
  linearBtn.textContent = 'Linear Search';
  form.appendChild(linearBtn);

  const binaryBtn = document.createElement('button');
  binaryBtn.type = 'submit';
  binaryBtn.name = 'action';
  binaryBtn.value = 'Binary Search';
  binaryBtn.textContent = 'Binary Search';
  form.appendChild(binaryBtn);

  form.onsubmit = function(event) {
    event.preventDefault();

    const target = parseInt(document.getElementById("target").value);
    const action = document.activeElement.value; 

    if (action === "Linear Search") {
      linearSearch(elementArray, target);
    } else if (action === "Binary Search") {
      binarySearch(elementArray, target);
    }
  };
}


function listDisplay(listy, numElements) {
  const container = document.getElementById("container");
  container.innerHTML = '';

  listy.forEach(element => {
    const div = document.createElement("div");
    div.style.width = (1000 / numElements) + "px";
    div.style.height = (element.getSize() * 10) + "px";
    div.style.backgroundColor = element.getColour();
    div.style.border = "solid";
    div.style.margin = "2px";
    container.style.display = "flex";
    container.style.alignItems = "flex-end";
    div.textContent = `${element.getSize()}`;
    container.appendChild(div);
  });
}

function listGenerator(max, numElements) {
  const elementArray = [];
  for (let i = 0; i < numElements; i++) {
    let size = Math.floor(Math.random() * max);
    let newElement = new dataElement(size, "White");
    elementArray.push(newElement);
  }
  return elementArray;
}
