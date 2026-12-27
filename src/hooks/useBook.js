import { useState, useEffect } from "react";

const STORAGE_KEY = 'evolve-2027-books';

export default function useBooks() {

    const [books, setBooks] = useState(() => {

        try {

            return JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            ) || [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(books)
        );
    }, [books]);

    function addBook(book) {

        const newBook = {
            ...book,
            id: crypto.randomUUID(),
            totalPages: Number(book.totalPages),
            addeAt: new Date().toISOString()
        };

        setBooks(previous => [...previous, newBook]);
    }

    return {
        books,
        addBook
    };
}