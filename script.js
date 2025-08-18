import https from 'https'
import fs from 'fs'

const parameters = process.argv


const url = parameters[2];
const selector = parameters[3];

console.log(url);
console.log(selector);


https.get(url, (res) => {

    let data  = '';

    res.on('data', (chunk) => {
        data += chunk
    })
    
    res.on('end', () => {
        fs.writeFile('index.html', data, (err) => {
            if(err){
                console.error('Failed to write file:', err);
            }
        }) 
    

})
  

})
    


