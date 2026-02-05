import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const rl = readline.createInterface({ input: stdin, output: stdout });

const modell = await rl.question("Add meg a kocsi modelljét:");
const brandd = await rl.question("Add meg a kocsi márkáját:");
const yearr = Number(await rl.question("Add meg a kocsi évjáratát:"));

fetch('https://surveys-5jvt.onrender.com/api/cars/', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    id: 10,
    model: modell,
    brand: brandd,
    year: yearr
  })
})
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
