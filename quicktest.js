const https = require('https');

// Test your API key directly
https.get({
    hostname: 'api.iplocate.io',
    path: '/api/lookup/8.8.8.8',
    headers: { 'X-API-Key': '972e743b770c18c3bca7b4bcd4bf8e34' }
}, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        const result = JSON.parse(data);
        console.log('✅ API Working!');
        console.log(`📍 Location: ${result.city}, ${result.country}`);
        console.log(`🏢 ISP: ${result.asn?.name}`);
        console.log(`🔒 VPN: ${result.privacy?.is_vpn}, Proxy: ${result.privacy?.is_proxy}`);
    });
});