async function binarySearch(elementArray, target) {
    let left = 0;
    let right = elementArray.length - 1;
    elementArray.forEach(el => el.setColour("Red"));

    while (left <= right) {
        let middle = Math.floor((left + right) / 2);
        elementArray[middle].setColour("CadetBlue");
        console.log(left, middle, right);
        listDisplay(elementArray, elementArray.length);
        await sleep(1000);

        if (elementArray[middle].getSize() === target) {
            console.log("Found!");
            elementArray.forEach(el => el.setColour("White"));
            elementArray[middle].setColour("Green");
            listDisplay(elementArray, elementArray.length);
            await sleep(10);
            return;
        }

        if (elementArray[middle].getSize() < target) {
            left = middle + 1;
            elementArray.slice(0,middle+1).forEach(e1 => e1.setColour("White"));
        } else {
            right = middle - 1;
            elementArray.slice(middle).forEach(e1 => e1.setColour("White"));
        }
    }
    elementArray.forEach(el => el.setColour("Red"));
    listDisplay(elementArray, elementArray.length);
    await sleep(10);
    return;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
