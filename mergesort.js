async function mergesort(elementArray) {
    const length = elementArray.length;
    let width = 1;

    while (width < length) {
        for (let i = 0; i < length; i += 2 * width) {
            let leftArr = elementArray.slice(i, i + width);
            let rightArr = elementArray.slice(i + width, i + 2 * width);
            leftArr.forEach(el => el.setColour("Red"));
            rightArr.forEach(el => el.setColour("Orange"));

            let mergedArr = leftArr.concat(rightArr);
            for (let j = 0; j < mergedArr.length; j++) {
                if (i + j < length) {
                    elementArray[i + j] = mergedArr[j];
                }
            }
            listDisplay(elementArray, length)
            await sleep(100);

            mergedArr = []

            let leftPointer = 0;
            let rightPointer = 0;

            while (leftPointer < leftArr.length && rightPointer < rightArr.length) {
                if (leftArr[leftPointer].getSize() <= rightArr[rightPointer].getSize()) {
                    leftArr[leftPointer].setColour("Green");
                    mergedArr.push(leftArr[leftPointer]);
                    leftPointer++;
                } else {
                    rightArr[rightPointer].setColour("Green");
                    mergedArr.push(rightArr[rightPointer]);  
                    rightPointer++;
                }
            }
            leftArr.forEach(el => el.setColour("Green"));
            rightArr.forEach(el => el.setColour("Green"));

            mergedArr = mergedArr.concat(leftArr.slice(leftPointer));

            mergedArr = mergedArr.concat(rightArr.slice(rightPointer));

            for (let j = 0; j < mergedArr.length; j++) {
                if (i + j < length) {
                    elementArray[i + j] = mergedArr[j];
                }
            }
            listDisplay(elementArray, length);
            await sleep(100);
            mergedArr.forEach(el => el.setColour("White"));
            for (let j = 0; j < mergedArr.length; j++) {
                if (i + j < length) {
                    elementArray[i + j] = mergedArr[j];
                }
            }
        }

        width *= 2;
    }

    searchButton(elementArray);
}
