const router = require('express').Router()
const { UserBlogs, User, Blog} = require('../models')
const { tokenExtractor } = require('../util/middleware')

router.post('/', async (req, res, next) => {
    const userBlogs = await UserBlogs.create(req.body)
    res.json(userBlogs)
})

router.put('/:id', tokenExtractor, async (req, res) => {
    const user = await User.findByPk(req.decodedToken.id)
    const blogInList = await UserBlogs.findByPk(req.params.id);
    if (user.id === blogInList.userId) {
      blogInList.read = req.body.read
      await blogInList.save()
      res.json(blogInList);
    } else {
      res.status(400).end()
    }
})

module.exports = router