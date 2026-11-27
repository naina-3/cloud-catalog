# Enterprise Cloud Service Catalog

## Local Port 8080 vs Vercel Production Port

Locally, the Cloud Service Catalog runs on my computer using port 8080. In index.js, the server selects process.env.PORT when it is provided; otherwise, it uses 8080. This lets me open the application at http://localhost:8080 during development. In production, Vercel manages the deployment environment and routes incoming web requests to the application. The production port is assigned and managed by Vercel, so developers should not assume that port 8080 is available or hard-code it. Using process.env.PORT where a listening server is required allows the application to adapt to the platform automatically when deployed.
