import amqp from 'amqplib'

 const sendData = async()=>{

    try {

        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()
        
        const exchange = "data"
        const normalRoutingKey = "normal"
        const subscribedRoutingKey = "subscribed"

        const message = {
            to:"abc@gamil.com",
            from:"bcd@gamil.com",
            subject:"application",
            body:"hello users"
        }

        await channel.assertExchange(exchange,"direct",{durable:true})

        await channel.assertQueue("subscribed_user",{durable:true})
        await channel.assertQueue("normal_user",{durable:true})

        await channel.bindQueue("subscribed_user",exchange,subscribedRoutingKey)
        await channel.bindQueue("normal_user,exchange,normalRoutingKey")


        channel.publish(exchange, subscribedRoutingKey, Buffer.from(JSON.stringify(message)),{persistent:true})

        console.log("mail was sent to subscribedUser",message)
        channel.publish(exchange,normalRoutingKey,Buffer.from(JSON.stringify(message)),{persistent:true})
        console.log("mail was sent to normalUser",message)

        setTimeout(()=>{
            connection.close()
        },500)
        
    } catch (error) {
        console.log(error)
    }
}

sendData()