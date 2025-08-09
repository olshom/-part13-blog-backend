const Blog = require('./blog')
const User = require('./user')
const UserBlogs = require('./UserBlogs')

User.hasMany(Blog)
Blog.belongsTo(User)
Blog.belongsToMany(User, {through: UserBlogs, as: 'users_marked' })
User.belongsToMany(Blog, {through: UserBlogs, as: 'readings'})


module.exports = { Blog, User, UserBlogs }