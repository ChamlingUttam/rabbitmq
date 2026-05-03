import amqp from "amqplib"

const receivedPayment = async()=>{

    try {
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "notification_exchange"
        const queue = "payment_queue"

        await channel.assertExchange(exchange,"topic",{durable:true})
        await channel.assertQueue(queue,{durable:true})

        await channel.bindQueue(queue,exchange,"payment.*")

        console.log("payment is waiting to proceed")

         channel.consume(queue,(message)=>{
            console.log("payment message was received",message)
            channel.ack(message)
         })


    } catch (error) {
        console.log(error)
    }
}

receivedPayment()