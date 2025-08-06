async function mergesort(elementArray) {
    const length = elementArray.length;
    let width = 1;
    while (width < length) {
        for (let i = 0; i < length; i += 2 * width) {
            let leftArr = elementArray.slice(i, i + width);
            let rightArr = elementArray.slice(i+width, i + 2 * width);
            let mergedArr = [];
            let leftPointer = 0;
            let rightPointer = 0;
            while (leftPointer < leftArr.length && rightPointer < rightArr.length) {
                if (leftArr[leftPointer] <= rightArr[rightPointer]) {
                    mergedArr.append(leftArr[leftPointer]);
                    leftPointer += 1;
                }
                else {
                    mergedArr.append(rightArr[rightPointer]);
                    rightPointer += 1;
                }
            }
            mergedArr.concat(leftArr.slice(leftPointer));
            mergedArr.concat(rightArr.slice(rightPointer));
            elementArray

        }
    }

}