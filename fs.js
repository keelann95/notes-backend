const fs = require("fs/promises")
const path = require('path')
const { json } = require("stream/consumers")


const readData = async () => {

    try {
        
        //path
    const  filePath = path.join(__dirname, 'data.json')

    //
    const data = await fs.readFile(filePath, "utf-8")


    const parsedData =JSON.parse(data)
    //filter
    const filtered = parsedData.filter( item => item.isCompleted

    )

    //map
    const uppecase = parsedData.map(
        item => item.content.toUpperCase()
    )

    console.log(filtered, uppecase);

    } catch (error) {
        console.error(error.message);
        
    }
    
    
}
readData()