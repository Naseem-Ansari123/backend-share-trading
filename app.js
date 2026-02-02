
const express = require('express')
// const stockRoute = require('./routes/stock');
const app = express()
const port = 3000

require('dotenv').config();
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use('/api/:symbol', async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const apikey = process.env.API_KEY;

    const apiUrl = `https://api.marketstack.com/v1/eod?access_key=${apikey}&symbols=${symbol}`;
    const response = await fetch(apiUrl);
    const dataU = await response.json();

    if (!dataU.data || dataU.data.length === 0) {
      return res.status(400).json({ error: 'No data received' });
    }
    

    const formattedData = dataU.data
      .map(item => ({
        x: new Date(item.date).toISOString().split('T')[0],
        y: [
          item.open,
          item.high,
          item.low,
          item.close
        ]
      })).reverse(); // oldest → latest

    res.json(formattedData);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Stock data fetch failed' });
  }
});


app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})


//https://api.marketstack.com/v1/eod?access_key=926a2550ff2b2e86a3fdb57e2fe458c5&symbols=NIFTY