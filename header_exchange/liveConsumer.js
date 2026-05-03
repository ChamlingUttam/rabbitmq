import amqp from "amqplib"

const liveReceive = async()=>{

    try {

        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "header_exchange"

        await channel.assertExchange(exchange,"headers",{durable:true})

        const q = await channel.assertQueue("",{exclusive:true})
        console.log("waiting for live stream",q)

        await channel.bindQueue(q.queue,exchange,"",{
            "x-match":"all",
            "notification_type":"live_video",
            "content_type":"live"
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

liveReceive()