const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/stock/:symbol', async (req, res) => {
    try {
        // Example: demo API (replace later)
        const symbol = req.params.symbol;

        const apiUrl = `https://api.marketstack.com/v1/eod?access_key=926a2550ff2b2e86a3fdb57e2fe458c5&symbols=${symbol}`;
         const response = await fetch(apiUrl);
        const data = await response.json();
        console.log(data);
        
        const timeSeries = response.data['Time Series (5min)'];

        const formattedData = Object.keys(timeSeries).map(time => {
            const candle = timeSeries[time];

            return {
                x: new Date(time),
                y: [
                    parseFloat(candle['1. open']),
                    parseFloat(candle['2. high']),
                    parseFloat(candle['3. low']),
                    parseFloat(candle['4. close'])
                ]
            };
        }).reverse(); // old → new

        res.json(formattedData);

    } catch (error) {
        res.status(500).json({ error: 'Stock data fetch failed' });
    }
});

module.exports = router;
