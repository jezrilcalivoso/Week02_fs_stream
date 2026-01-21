const fs = require('fs');
const path = require('path');

// Define the file path
const filePath = path.join(__dirname, 'output.txt');

const dataToWrite = 'Hello this is a sample text written to the file.\n';

// Write to the file synchronously
try {
    fs.writeFileSync(filePath, dataToWrite, 'utf8');
    console.log('File written successfully (synchronously).');
} catch (error) {
    console.error('Error writing the file:', error);
}

// Write to the file asynchronously
fs.writeFile(filePath, dataToWrite, 'utf-8', (err) => {
    if (err) {
        console.error("Error writing the file", err);
        return;
    }
    console.log("File written successfully (asynchronously).")
})