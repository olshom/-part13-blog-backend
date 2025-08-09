const router = require('express').Router()
const { Op } = require('sequelize')
const { tokenExtractor } = require('../util/middleware')

const { Blog, User } = require('../models')


router.get('/', async (req, res) => {
  const where = {}

  if ( req.query.search ) {
    where[Op.or]=[
        {
          title: {
            [Op.iLike]: `%${req.query.search}%`
          }
        },
        {
          author: {
            [Op.iLike]: `%${req.query.search}%`
          }
        }
      ]
    }

  const blogs = await Blog.findAll({
    attributes: { exclude: ['userId'] },
    include: {
      model: User,
      attributes: ['name']
    }, where,
    order: [['likes', 'DESC']]
  })
  res.json(blogs)
})

router.post('/',tokenExtractor, async (req, res) => {
  try {
    const user = await User.findByPk(req.decodedToken.id)
    const blog = await Blog.create({...req.body, userId: user.id, date: new Date()});
    res.json(blog);
  } catch (err) {
    res.status(400).json({err})
  }
})

const blogFinder = async(req, res, next) => {
  req.blog = await Blog.findByPk(req.params.id)
  next()
}
router.delete('/:id', blogFinder, tokenExtractor, async (req, res) => {
  if (req.blog) {
      const user = await User.findByPk(req.decodedToken.id)
      if (user.id === req.blog.userId) {
        await req.blog.destroy();
        res.status(204).end();
      } else {
        return res.status(401).json({ error: "you don't have rights to delete this blog" })
      }

  } else {
    res.status(404).end()
  }
})

router.get('/:id', blogFinder, async (req, res) => {
    if (req.blog) {
      res.json(req.body);
    } else {
      res.status(404).end();
    }
})

router.put('/:id', blogFinder, async (req, res) => {
  if (req.blog) {
    req.blog.likes = req.body.likes
    await req.blog.save()
    res.json(req.blog)
  } else {
    res.status(404).end()
  }
})

module.exports = router
