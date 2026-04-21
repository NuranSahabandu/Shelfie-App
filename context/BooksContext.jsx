import { createContext, useEffect, useState } from "react";
import { databases, ID, client } from "../lib/appwrite";
import { Permission, Query, Role } from "appwrite";
import { useUser } from "../hooks/useUser";

const DATABASE_ID = "69d3dddd002fcf79c695"
const COLLECTION_ID = "69d3de9e000df1eda16c"

export const BooksContext = createContext()

export function BooksProvider({ children }) {
    const [books, setBooks] = useState([])
    const { user } = useUser()
    
    async function fetchBooks() {
        try{
            const response = await databases.listDocuments(
                DATABASE_ID, 
                COLLECTION_ID,
                [
                    Query.equal('userId', user.$id)
                ]
            )
            setBooks(response.documents)
            console.log(response.documents)
            return response
        } catch(error) {
            console.log(error.message)
        }
    }

    async function fetchBookById(id) {
        try{
            const response = await databases.getDocument(
                DATABASE_ID,
                COLLECTION_ID,
                id
            )

            return response
        } catch(error) {
            console.log(error.message)
        }
    }

    async function createBook(data) {
        try{
            const newBook = await databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                {...data, userId: user.$id},
                [
                    Permission.read(Role.user(user.$id)),
                    Permission.update(Role.user(user.$id)),
                    Permission.delete(Role.user(user.$id)),
                ]
            )
            setBooks((prevBooks) => [...prevBooks, newBook])
        } catch(error) {
            console.log(error.message)
        }
    }

    async function deleteBook(id) {
        try{
            await databases.deleteDocument(
                DATABASE_ID,
                COLLECTION_ID,
                id
            )
            setBooks((prevBooks) => prevBooks.filter(book => book.$id !== id))
        } catch(error) {
            console.log(error.message)
        }
    }

    useEffect(()=>{
        if(user){
            fetchBooks()
        } else {
            setBooks([])
        }
    }, [user])

    return (
        <BooksContext.Provider value={{ books, fetchBooks, fetchBookById, createBook, deleteBook }}>
            {children}
        </BooksContext.Provider>
    )
}