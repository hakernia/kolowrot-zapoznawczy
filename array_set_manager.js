// Number Set Manager
class NumberSetManager {
    constructor() {
        this.numbers = new Set();       // Holds arrays of numbers
        this.usedNumbers = new Set();  // Tracks used arrays
    }

    // 1. Create a set of arrays of numbers
    createSet(numbersArray) {
        this.numbers = new Set(numbersArray.map(arr => JSON.stringify(arr)));
        this.usedNumbers.clear();
    }

    // 2. Mark all arrays as unused
    markAllUnused() {
        this.usedNumbers.clear();
    }

    // 3. Mark a selected array as used
    markUsed(array) {
        const serialized = JSON.stringify(array);
        if (this.numbers.has(serialized)) {
            this.usedNumbers.add(serialized);
        } else {
            throw new Error(`Array ${JSON.stringify(array)} is not in the set.`);
        }
    }

    // 4. Select a random array from the set
    selectRandom() {
        const allNumbers = Array.from(this.numbers).map(arr => JSON.parse(arr));
        return allNumbers[Math.floor(Math.random() * allNumbers.length)];
    }

    // 5. Select a random unused array from the set
    selectRandomUnused() {
        const unusedNumbers = Array.from(this.numbers).filter(arr => !this.usedNumbers.has(arr)).map(arr => JSON.parse(arr));
        if (unusedNumbers.length === 0) {
            throw new Error("No unused arrays available.");
        }
        return unusedNumbers[Math.floor(Math.random() * unusedNumbers.length)];
    }

    // 6. Return count of all arrays in the set
    getTotalCount() {
        return this.numbers.size;
    }

    // 7. Return count of all unused arrays in the set
    getUnusedCount() {
        return Array.from(this.numbers).filter(arr => !this.usedNumbers.has(arr)).length;
    }

    // 8. Get unused arrays with the first element equal to n
    getUnusedWithFirstElement(n) {
        return Array.from(this.numbers)
            .filter(arr => !this.usedNumbers.has(arr))
            .map(arr => JSON.parse(arr))
            .filter(arr => arr[0] === n);
    }
	
    // 9. Get unique first elements of unused arrays
    getUniqueFirstElementsOfUnused() {
        const unusedNumbers = Array.from(this.numbers)
            .filter(arr => !this.usedNumbers.has(arr))
            .map(arr => JSON.parse(arr));
        return [...new Set(unusedNumbers.map(arr => arr[0]))];
    }

}

// Example Usage
//const manager = new NumberSetManager();
//manager.createSet([[1, 2], [3, 4], [5, 6]]);
//console.log("Total count:", manager.getTotalCount());
//console.log("Unused count:", manager.getUnusedCount());
//console.log("Random array:", manager.selectRandom());
//console.log("Random unused array:", manager.selectRandomUnused());
//manager.markUsed([3, 4]);
//console.log("Unused count after marking [3, 4] used:", manager.getUnusedCount());
//console.log("Unused arrays with first element 1:", manager.getUnusedWithFirstElement(1));
