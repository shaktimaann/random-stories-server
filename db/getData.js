import fs from 'node:fs/promises'

async function getData(){
    const res = await fetch('https://shortstories-api.onrender.com/stories')
    const data = await res.json()
    const string = JSON.stringify(data,null,2)

    await fs.writeFile('data.js',string)
    console.log('data saved')
}

getData()
