class Queue {
    private items: number[];
    
    constructor() {
        this.items = [];
    }

    enqueue(element: number) {
        this.items.push(element);
    }

    dequeue() {
        if (!this.isEmpty()) {
            return this.items.shift();
        }
        this.items = [];
    }

    peek() {
        if (this.isEmpty()) {
            this.items = [];
            return undefined;
        }
        return this.items[0];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }
}