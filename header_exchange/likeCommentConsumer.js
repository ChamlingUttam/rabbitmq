import amqp from "amqplib"

const activityReceive = async()=>{

    try {

        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "header_exchange"

        await channel.assertExchange(exchange,"headers",{durable:true})

        const q = await channel.assertQueue("",{exclusive:true})
        console.log("waiting for live stream",q)

        await channel.bindQueue(q.queue,exchange,"",{
            "x-match":"any",
            "notification_type_comment":"comment",
            "notification_type_like":"like",
            "content_type":"activity"
        })

        channel.consume(q.queue,(message)=>{
            if(message!==null){
                console.log("notification recevied",message)
                channel.ack(message)
            }
        })
        
    } catch (error) {
        console.error(error)
    }
}

activityReceive()