import amqp from "amqplib"

const videoReceive = async()=>{

    try {
        const connection = await amqp.connect("amqp://localhost")

        const channel = await connection.createChannel()

        const exchange = "header_exchange"

        await channel.assertExchange(exchange,"headers",{durable:true})
        const q = await channel.assertQueue("",{exclusive:true})

        console.log("new video is waiting",q)

        await channel.bindQueue(q.queue,exchange,"",{
            "x-match":"all",
            "notification_type":"new_video",
            "content_type":"video"
        })

        channel.consume(q.queue,(message)=>{
            console.log("notification received",message)
            channel.ack(message)
        })
    } catch (error) {
        console.error(error)
    }
}

videoReceive()