import sqlite3 from 'sqlite3'
import { open } from 'sqlite'




export default async function sendData(req,res){

    const db = await open({
        filename:'./db/database.db',
        driver:sqlite3.Database
    })



    try{

        const randomInt = Math.floor(Math.random()*146)+1
        const rawData = await db.get(`SELECT * FROM stories WHERE id=?`,[randomInt])
        await res.status(200).json(rawData)

    }catch(err){
        console.log(err)
        await res.end()
    }finally{
        (await db).close()

    }

}