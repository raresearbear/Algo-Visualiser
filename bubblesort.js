async function bubblesort(elementArray) {
    removeButtons();
    let sortedFlag = false;

    while (!sortedFlag) {
        sortedFlag = true;

        for (let i = 0; i < elementArray.length - 1; i++) {
            elementArray[i].setColour("Red");
            elementArray[i + 1].setColour("Red");
            listDisplay(elementArray, elementArray.length);

            await sleep(0.01);

            if (elementArray[i + 1].getSize() < elementArray[i].getSize()) {
                let temp = elementArray[i];
                elementArray[i] = elementArray[i + 1];
                elementArray[i + 1] = temp;
                sortedFlag = false;
            }

            elementArray[i].setColour("White");
            elementArray[i + 1].setColour("White");
        }
    }

    elementArray.forEach(el => el.setColour("Green"));
    listDisplay(elementArray, elementArray.length);

    searchButton(elementArray);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
