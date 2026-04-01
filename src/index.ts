import { log, error } from 'node:console'
import { createServer } from 'node:http'
import { createApplication } from './app/index.js';

;(async function main() {
    try {
        const server = createServer(createApplication())
        const PORT: number = 8000
        server.listen(PORT, ()=> {
            log(`HTTP server is running at port ${PORT}`)
        })
    } catch (err) {
        error(err)
    }
})()

