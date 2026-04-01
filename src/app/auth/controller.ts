import type { Request, Response } from "express"
import { createHmac, randomBytes } from 'node:crypto'
import { signupPayloadModel } from './models.js'
import { db } from "../../db/index.js"
import { userTable } from "../../db/schema.js"
import { eq } from "drizzle-orm"

class AuthenticationController{
    public async handleSignup(req:Request, res: Response){
        const vaildation = await signupPayloadModel.safeParse(req.body)

        if(vaildation.error) {
            return res
                    .status(400)
                    .json({
                        message: 'Body Validation failed', 
                        error: vaildation.error.issues
                    })
        }

        const {firstName, lastName, email, password} = vaildation.data

        const userEmailRes = await db.select().from(userTable).where(eq(userTable.email, email))

        if(userEmailRes.length > 0){
            return res
                    .status(400)
                    .json({
                        message: `user with email ${email} already exist`,
                        error: 'Duplicate email entry'
                    })
        }

        const salt = randomBytes(32).toString('hex')
        const hash = createHmac('sha256', salt).update(password).digest('hex')

        const [result] = await db.insert(userTable).values({
            firstName,
            lastName,
            email,
            password: hash,
            salt
        }).returning({id: userTable.id})

        return res
                .status(201).json({
                    message: 'User has been created successfully',
                    data: {
                        id: result?.id
                    }
                })
    }
}

export default AuthenticationController