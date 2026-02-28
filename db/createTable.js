import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'node:path'

async function createTable(){
    const db = await open({
        filename:'database.db',
        driver:sqlite3.Database
    })

    await db.exec(`CREATE TABLE stories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        author CHAR,
        title TEXT NOT NULL,
        story TEXT NOT NULL
        );`)

    await db.close()

    console.log("table created")
}


createTable()