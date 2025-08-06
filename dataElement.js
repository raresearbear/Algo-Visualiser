class dataElement {
    constructor(size, colour) {
        this.size = size;
        this.colour = colour; 
    }

    setColour(newColour) {
        this.colour = newColour; 
    }

    getSize() {
        return this.size;
    }
    
    getColour() {
        return this.colour;
    }
}