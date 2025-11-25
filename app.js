const express = require('express');
const http 	  = require('http');
const os 	  = require('os');
const fs 	  = require('fs');

console.log('Before file read');
fs.readFile('myfile.txt', 'utf8', (error, data) => {
	if (error) throw error;
	console.log("File contents:", data);
});
console.log('After file read');
const app = express();
app.get('/', (req, res) => res.send('Hello World!'));
app.listen(8080);
