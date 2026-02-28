import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'node:path'
import fs from 'node:fs/promises'



const data =  JSON.parse(await fs.readFile('data.json'))

const dbPath = path.join('database.db')


async function seedTable(){

    const db = await open({
        filename:'database.db',
        driver:sqlite3.Database
        })

    try{

    await db.exec('BEGIN TRANSACTION')

    for(const {title, author,story} of data){
        await db.run(`INSERT INTO stories(author, title, story) VALUES (?,?,?)`,[author,title,story])
        
    }

    await db.exec('COMMIT')
    console.log('data inserted successfully')
    



}catch(err){
    await db.exec('ROLLBACK')
    console.log(err)
}
finally{
    db.close()
    console.log('connection closed')

}


}


seedTable()