// What is this question asking?
// You need to manage a collection of books.
// Tasks:
// 1. Add new books.
// 2. Borrow books.
// 3. Return books.
// 4. Display available books.
console.log("Mini Library Management System");
let library = [];
let ids=0;
function addBook(booktitle,bookauthor){
    ids++;
    var obj={};
    obj.id=ids;
    obj.title=booktitle;
    obj.author=bookauthor;
    obj.borrowed=false;
    library.push(obj);
    return "BOOK ADDED SUCCESFULLY";
}
function showAvailableBooks(){
    return library;
}
function borrowBook(borrowid){
    for(let book of library){
        if(book.id==borrowid && book.borrowed==false){
            book.borrowed=true;
            break;
        }
    }
    return library;
}
function returnBook(returnid){
     for (let book of library) {
       if (book.id == returnid && book.borrowed == true) {
         book.borrowed = false;
         break;
       }
     }
     return library;
}
console.log(addBook("Atomic Habits", "James Clear"));
console.log(showAvailableBooks());
console.log(borrowBook(1))
console.log(returnBook(1))
console.log(addBook("Pride and Prejudice", "Jane Austen"));
console.log(showAvailableBooks());