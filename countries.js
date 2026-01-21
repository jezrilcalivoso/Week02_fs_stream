const fs = require('fs');
const csv = require('csv-parser');
const countries = [];

fs.createReadStream('input_countries.csv')
.pipe(csv())
.on('data', (data) => countries.push(data.country))
.on('end', () => {
    console.log(`input_countries.csv file successfully read (${countries.length} total records).`);
    const uniqueCountries = new Set(countries);
    console.log(`${uniqueCountries.size} countries in the file:`);
    console.log(uniqueCountries);
});