const jwt = require('jsonwebtoken');
const {SECRET} = require('./config');
const Session = require('../models/session')

const tokenExtractor = async (req, res, next) => {
  const authorization = req.get('authorization')
  if (authorization && authorization.toLowerCase().startsWith('bearer')) {
    try {
      const existingSession = await Session.findOne({
        where: {
          token: authorization.substring(7)
        }
      })
      console.log('I am trying to check token', existingSession )
      if (!existingSession || !existingSession.isValid) {
        return res.status(401).json({ error: 'session invalid'})
      }
      req.decodedToken = jwt.verify(authorization.substring(7), SECRET)
      req.sessionId = existingSession.id
    } catch{
      return res.status(401).json({ error: 'token invalid'})
    }
  } else {
    return res.status(401).json({ error: 'token missing' })
  }
  next()
}
const errorHandler = (error, request, response, next) => {
  if (error.name === 'SequelizeValidationError') {
    return response.status(400).send({ error: error.errors[0].message })
  }

  next(error)
}

module.exports = {
  errorHandler, tokenExtractor
}