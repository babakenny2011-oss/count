const express = require('express');
const axios = require('axios');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

let lastSubscriberCount = 0;

// Replace this with your YouTube channel ID (NOT @handle)
const CHANNEL_ID = "UCsSXKRxQWyUHTXMlmPqIaow";
const API_KEY = "AIzaSyBlRRIh-xmoWPSaqfa1hKVVYPADCEL9OJo"; // Get this from Google Cloud
const HMAC_SECRET = "shared_secret_key"; // Match this with your Roblox script

app.get('/check-subscriber', async (req, res) => {
  try {
    const url = `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${UCsSXKRxQWyUHTXMlmPqIaow}&key=${AIzaSyBlRRIh-xmoWPSaqfa1hKVVYPADCEL9OJo}`;
    const { data } = await axios.get(url);
    const stats = data.items[0].statistics;
    const subCount = parseInt(stats.subscriberCount);

    const newSub = subCount > lastSubscriberCount;
    lastSubscriberCount = subCount;

    const payload = {
      newSubscriber: newSub,
      timestamp: new Date().toISOString(),
      subscriberCount: subCount
    };

    const hmac = crypto.createHmac('sha256', HMAC_SECRET);
    hmac.update(JSON.stringify(payload));
    const signature = hmac.digest('hex');

    res.json({ ...payload, signature });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch subscriber count' });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
