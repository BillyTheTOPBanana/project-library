function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error("This is a constructor function. Only call it with 'new'!");
    }
    
    this.title  = title;
    this.author = author;
    this.pages  = pages;
    this.read   = read;

    this.info = function() {
        return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "read" : "not read yet"}`;
    };
}



/* 
example
console.log(theHobbit.info()); // "The Hobbit by J.R.R. Tolkien, 295 pages, not read yet"
*/
