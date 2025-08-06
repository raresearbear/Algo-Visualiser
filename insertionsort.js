async function insertionsort(elementArray) {
    removeButtons();
    let sortedArray = [];
    for (let i = 0; i < elementArray.length; i++) {
        let currentElement = elementArray[i];
        currentElement.setColour("Red");
        sortedArray.push(currentElement);
        let j = sortedArray.length - 1;

        let displayArray = sortedArray.concat(elementArray.slice(i + 1));
        listDisplay(displayArray, displayArray.length);
        await sleep(0.01);

        while (j > 0 && currentElement.getSize() < sortedArray[j - 1].getSize()) {
            let temp = sortedArray[j];
            sortedArray[j] = sortedArray[j - 1];
            sortedArray[j - 1] = temp;

            displayArray = sortedArray.concat(elementArray.slice(i + 1));
            listDisplay(displayArray, displayArray.length);
            await sleep(0.01);
            j -= 1;
        }

        sortedArray[j].setColour("Green");
    }

    listDisplay(sortedArray, sortedArray.length);
    searchButton(sortedArray);
}
