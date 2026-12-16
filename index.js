const express = require('express')
const mongoose = require('mongoose')

const app = express()
const PORT = process.env.PORT || 5000

const start = async () => {
    try {
        await mongoose.connect('')
    } catch (err) {console.error(err)}
}
