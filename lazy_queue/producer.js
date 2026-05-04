import amqp from "amqplib"
// import { lazy } from "react"

const sendData = async(message)=>{

    try {
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "lazy_queue_exchange"
        const queue = "lazy_queue"
        const routingKey="routing_key"

        await channel.assertExchange(exchange,"direct",{durable:true})
        await channel.assertQueue(queue,{
            durable:true,
            "x-queue-mode":"lazy"
        })

        await channel.bindQueue(queue,exchange,routingKey)

        channel.publish(queue,routingKey,Buffer.from(JSON.stringify(message)),{persistent:true})

        setTimeout(()=>{
            connection.close()
        },500)
    } catch (error) {
        console.error(error)
    }
}

sendData("hello from producer")