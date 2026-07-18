const Agent = require('../models/auth.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


const login = async(req, res) => {
    const {email, password} = req.body

    if (!email || !password) {
        return res.status(400).json({
            message: "All fields are required",
        })
    }

    const agent = await Agent.findOne({email})

    if (!agent) {
        return res.status(404).json({
            message: "Agent not found",
        })
    }

    const isPasswordValid = await bcrypt.compare(password, agent.password)

    if (!isPasswordValid) {
        return res.status(401).json({
            message: "Invalid password",
        })
    }

    const token = jwt.sign({
        _id: agent._id,
        email: agent.email,
        name: agent.name,
        role: "agent"
    }, 
    process.env.JWT_SECRET, {
        expiresIn: "24h"
    })

    return res.status(200).json({
        message: "Login successful",
        data: token
    })
}

const register = async (req, res) => {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "All fields are required",
        })
    }

    const isAgentExist = await Agent.findOne({ email })

    if (isAgentExist) {
        return res.status(400).json({
            message: "Agent already exist",
        })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const newAgent = await Agent.create({
        name,
        email,
        password: hashedPassword
    })

    return res.status(201).json({
        message: "Agent registered successfully",
        data: newAgent
    })
}


module.exports = {
    login,
    register
}