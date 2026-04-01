import express from 'express'
import type { Express } from 'express'

export function createApplication(): Express {
    const app = express()

    // middlewares

    app.get('/', (req, res) => {
        return res.json({
            message: 'Auth service is running'
        })
    })

    return app
}