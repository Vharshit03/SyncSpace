const redis = require('redis')

const redisClient = redis.createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: 'redis-10933.crce206.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 10933
    }
})

module.exports = redisClient