import https from 'https';
import * as cheerio from 'cheerio';

const parameters = process.argv;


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
    

    const $ = cheerio.load(data);

    console.log($(selector).text());
    
})  
})
    


