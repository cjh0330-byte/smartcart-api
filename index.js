const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

let cache = {
  deals: [],
  lastUpdated: 0
};

// ⬇️ Later, you’ll paste your REAL scraper code inside this function.
// For now, it just returns some fake example deals so everything works.
async function scrapeAllStores() {
  // TODO: Replace this with real scraping logic for Walmart, Costco, etc.
  return [
    {
      id: 1,
      store: 'Walmart',
      title: 'Example: 4L Milk',
      price: 4.99,
      regularPrice: 6.49,
      savings: 1.50,
      location: 'Metro Vancouver',
      validUntil: '2025-12-31'
    },
    {
      id: 2,
      store: 'Costco',
      title: 'Example: Chicken Breasts',
      price: 18.99,
      regularPrice: 24.99,
      savings: 6.00,
      location: 'Burnaby',
      validUntil: '2025-12-31'
    }
  ];
}

async function refreshDealsIfNeeded() {
  const SIX_HOURS = 1000 * 60 * 60 * 6;

  const needsRefresh =
    cache.deals.length === 0 ||
    Date.now() - cache.lastUpdated > SIX_HOURS;

  if (needsRefresh) {
    console.log('Refreshing deals…');
    const deals = await scrapeAllStores();
    cache.deals = deals;
    cache.lastUpdated = Date.now();
  }
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/deals', async (req, res) => {
  try {
    await refreshDealsIfNeeded();
    res.json({
      lastUpdated: cache.lastUpdated,
      deals: cache.deals
    });
  } catch (err) {
    console.error('Error in /deals:', err);
    res.status(500).json({ error: 'Failed to load deals' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`SmartCart API listening on port ${PORT}`);
});
