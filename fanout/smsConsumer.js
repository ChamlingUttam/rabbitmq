import amqp from "amqplib"

const smsConsumer = async()=>{

    try {
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "fanout_exchange"


        await channel.assertExchange(exchange,"fanout",{durable:true})

        const queue = await channel.assertQueue("",{exclusive:true})
        console.log("notification is waiting",queue)

        await channel.bindQueue(queue.queue,exchange,"")

        channel.consume(queue.queue,(message)=>{
            if(message!==null){
                console.log("notification received",message)
                channel.ack(message)
            }
        })


    } catch (error) {
        console.error(error)
    }
}

smsConsumer()