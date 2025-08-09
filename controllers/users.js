const router = require('express').Router()
const { User, Blog, UserBlogs } = require('../models')
const {Op} = require('sequelize');


router.get('/', async (req, res) => {
  const users = await User.findAll({
    include: [{
      model: Blog,
      attributes: { exclude: ['userId']}
    },
      {
        model: Blog,
        as: 'readings',
        attributes: { exclude: ['userId']},
        through: {
          attributes: []
        }
      }]
  })
  res.json(users)
})

router.post('/', async (req, res, next) => {
  try {
    const user = await User.create(req.body)
    res.json(user)
  } catch (error) {
    next(error)
  }
})

router.get('/:id', async (req, res) => {
  const where = {}

  if ( req.query.read ) {
    where.read = req.query.read === "true"
    }

  const user = await User.findByPk(req.params.id, {
     attributes: { exclude: [''] } ,
    include: [
      {
        model: Blog,
        attributes: { exclude: ['userId']}
      },
      {
        model: Blog,
        as: 'readings',
        attributes: { exclude: ['userId']},
        through: {
          attributes: ['read', 'id'],
          as: 'readinglists',
        where
        }
      }
    ]
  })
  if (user) {
    res.json(user)
  } else {
    res.status(404).end()
  }
})

router.put('/:username', async (req, res)=>{
  const user = await User.findOne({
    where: {
      username: req.params.username,
    },
  })

  if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

  user.username = req.body.username
  await user.save()
  res.json(user)
})

module.exports = router