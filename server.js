const express = require('express');
const redis = require('redis');

const app = express();
const client = redis.createClient({ url: 'redis://cache:6379' });

client.connect();

app.get('/', async (req, res) => {
    const visits = await client.incr('visits');
    res.send(`Visits: ${visits}`);
});

app.listen(3000, '0.0.0.0');
