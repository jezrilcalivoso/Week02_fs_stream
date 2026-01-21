const fs = require('fs');

const readStream = fs.createReadStream('read_stream.txt', {encoding: 'utf-8'});
const writeStream = fs.createWriteStream('write_stream.txt', {encoding: 'utf-8'});

readStream.pipe(writeStream);

