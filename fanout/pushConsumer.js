import amqp from "amqplib"

const pushReceive = async()=>{

    try {
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "fanout_exchange"

        await channel.assertExchange(exchange,"fanout",{durable:true})

        const queue = await channel.assertQueue("",{exclusive:true})
        console.log("wating for message",queue)

        //bindQueue(queue_name,with_whom_You_want_to_exchange,routingKey)
        await channel.bindQueue(queue.queue,exchange,"")


        channel.consume(queue.queue,(message)=>{
            if(message!==null){
                console.log('notification is recived',message)
                channel.ack(message)
            }
        })
    } catch (error) {
        console.log(error)
    }
}

pushReceive()