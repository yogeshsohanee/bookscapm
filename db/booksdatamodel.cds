namespace db.books;

type BooksAgeGroup : String enum {
    kids = 'KIDS';
    Adult = 'ADULT';
}

entity Books {
    key ID             : UUID;
        title          : String;
        author         : String;
        price          : Decimal(10, 2);
        publishedDate  : DateTime;
        digitalCopy    : Boolean;
        booksAgeGroupo : BooksAgeGroup;
}

entity Library {
    key LibID      : UUID;
        totalBooks : Integer;
}
