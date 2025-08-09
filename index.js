require('express-async-errors')
const express = require('express')
const app = express()
const { PORT} = require('./util/config')
const { connectToDatabase } = require('./util/db')

const blogRouter = require('./controllers/blogs')
const userRouter = require('./controllers/users')
const loginRouter = require('./controllers/login')
const logoutRouter = require('./controllers/logout')
const statisticRouter = require('./controllers/authors')
const readinglistRouter = require('./controllers/reading_lists')
const {errorHandler} = require('./util/middleware');

app.use(express.json())
app.use('/api/blogs', blogRouter)
app.use('/api/users', userRouter)
app.use('/api/login', loginRouter)
app.use('/api/logout', logoutRouter)
app.use('/api/authors', statisticRouter)
app.use('/api/readinglists', readinglistRouter)
app.use(errorHandler)

const start = async () => {
  await connectToDatabase()
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

start()