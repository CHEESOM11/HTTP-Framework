const http = require('http');
const url = require('url');
const HOSTNAME = 'localhost';
const PORT = 5000;

function shopping_framework() {
    const routes = [];

    const app = {
        get: (path, handler) => {
            routes.push({ method: 'GET', path, handler });
        },
        post: (path, handler) => {
            routes.push({ method: 'POST', path, handler });
        },
        delete: (path, handler) => {
            routes.push({ method: 'DELETE', path, handler });
        },
        listen: (port, hostname, callback) => {
            const server = http.createServer((req, res) => {
                const parsedUrl = url.parse(req.url, true);
                const path = parsedUrl.pathname;
                const method = req.method;

                res.json = (data) => {
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify(data));
                };

                res.status = (code) => {
                    res.statusCode = code;
                    return res;
                };

                // simple JSON body parser for POST/PUT/PATCH
                const handleRequest = () => {
                    let matched = false;
                    for (const route of routes) {
                        if (route.method === method) {
                            if (route.path === path) {
                                req.params = {};
                                route.handler(req, res);
                                matched = true;
                                break;
                            } else if (route.path === '/v1/items/:itemId' && path.startsWith('/v1/items/')) {
                                req.params = { itemId: path.split('/')[3] };
                                route.handler(req, res);
                                matched = true;
                                break;
                            }
                        }
                    }
                    if (!matched) {
                        res.statusCode = 404;
                        res.end('Not Found');
                    }
                };

                if (method === 'POST' || method === 'PUT' || method === 'PATCH') {
                    let body = '';
                    req.on('data', chunk => { body += chunk; });
                    req.on('end', () => {
                        try {
                            req.body = body ? JSON.parse(body) : {};
                        } catch (e) {
                            req.body = {};
                        }
                        handleRequest();
                    });
                } else {
                    handleRequest();
                }
            });

            // expose error events so callers can react (e.g. port in use)
            server.on('error', (err) => {
                console.error('HTTP server error:', err.message);
            });

            server.listen(port, hostname, callback);
            return server;
        }
    };

    

    return app;
}



module.exports = shopping_framework;
module.exports.HOSTNAME = HOSTNAME;
module.exports.PORT = PORT;

