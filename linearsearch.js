async function linearSearch(elementArray, target) {
    console.log("what");
    elementArray.forEach(el => el.setColour("Red"));
    for (let i = 0; i < elementArray.length; i++) {
        elementArray[i].setColour("Blue");
        listDisplay(elementArray,elementArray.length);
        await sleep(100);
        if (elementArray[i].getSize() == target) {
            elementArray.forEach(e => e.setColour("White"));
            elementArray[i].setColour("Green");
            listDisplay(elementArray,elementArray.length);
            await sleep(10);
            return;
        }
        elementArray[i].setColour("White");
    }
    elementArray.forEach(e => e.setColour("Red"));
    listDisplay(elementArray, elementArray.length);
    await sleep(10);
    return;
}