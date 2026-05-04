import amqp from "amqplib"

const receiveMsg=async()=>{

    try {
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        // const exchange = "priority_exchange"
        const queue = "priority_queue"
        // const routingKey = "priority_key"

        await channel.assertQueue(queue,
            {durable:true,
            arguments : {"x-max-priority":10}
    })
        console.log("waiting for message")

        channel.consume(queue,(message)=>{
            if(message!==null){
                console.log("message is received",message)
                channel.ack(message)
            }
        })



    } catch (error) {
        console.log(error)
    }
}

receiveMsg()