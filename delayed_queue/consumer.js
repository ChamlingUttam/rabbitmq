import amqp from "amqplib"

const receiveMsg = async()=>{

    try {
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        // const exchange = "delayed_queue_exchange"
        const queue = "delayed_queue"

        await channel.assertQueue(queue,{durable:true})

        channel.consume(queue,(message)=>{
            if(message!==null){
                const msg = JSON.parse(message.content.toString())
                console.log("received batchid with orders",msg)
                channel.ack(msg)
            }
        })
    } catch (error) {
        console.log(error)
    }
}

receiveMsg()