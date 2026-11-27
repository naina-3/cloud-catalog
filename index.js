
const express = require('express');
const app = express();

const PORT = process.env.PORT || 8080;

// Serve the HTML website from the public folder
app.use(express.static('public'));
app.get('/', (req, res) => {
    res.redirect('/index.html');
});

// 1. Cloud Services API
app.get('/api/services', (req, res) => {
    const services = [
        {
            serviceId: 1,
            serviceName: 'Amazon EC2',
            category: 'IaaS',
            pricingModel: 'Pay-as-you-go'
        },
        {
            serviceId: 2,
            serviceName: 'AWS Lambda',
            category: 'PaaS',
            pricingModel: 'Pay-per-request'
        },
        {
            serviceId: 3,
            serviceName: 'Amazon S3',
            category: 'IaaS',
            pricingModel: 'Pay-per-storage'
        },
        {
            serviceId: 4,
            serviceName: 'Google Cloud Run',
            category: 'PaaS',
            pricingModel: 'Pay-per-use'
        }
    ];

    res.json(services);
});

// 2. Application Status API
app.get('/api/status', (req, res) => {
    res.json({
        status: 'Operational',
        developer: 'Nayana',
        environment: 'Cloud PaaS'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running locally on http://localhost:${PORT}`);
});
