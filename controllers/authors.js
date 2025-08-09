const router = require('express').Router()
const { Op } = require('sequelize')
const { Blog } = require('../models')
const {sequelize} = require('../util/db');

router.get('/', async (req, res) => {

  const result = await Blog.findAll({
    attributes: ['author',
      [sequelize.fn('COUNT', sequelize.col('id')), 'articles'],
      [sequelize.fn('SUM', sequelize.col('likes')), 'likes']
    ],
    group: ['author'],
    order: [['likes', 'DESC']]
  })
  res.json(result)
})

module.exports = router