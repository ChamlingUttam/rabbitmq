import amqp from "amqplib"

const receiveOrderMessage = async()=>{

    try {
        const connection = await amqp.connect("amqp//localhost")
        const channel = await connection.createChannel()

        const exchange = "notification_exchange"
        const queue = "order_queue"

        await channel.assertExchange(exchange,"topic",{durable:true})
        await channel.assertQueue(queue,{durable:true})
        await channel.bindQueue(queue,exchange,"order.*")

        console.log("waiting for order to place" )

        channel.consume(queue,(message)=>{
            if(message!==null){
                console.log("received the order message",message)
                channel.ack(message)
            }
        })
    } catch (error) {
        console.log(error)
    }

}

receiveOrderMessage()