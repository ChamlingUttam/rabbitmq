import amqp from "amqplib"

const receivedMsg = async()=>{

    try {
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const queue = "lazy_queue"

        await channel.assertQueue(queue,{
            durable:true,
            "x-queue-mode":"lazy"
        
        })
        console.log("wating fo rmessage")

        channel.connection(queue,(msg)=>{
            if(msg!==null){
                const message = JSON.parse(msg.content.toString())
                console.log("received the message",message)
                channel.ack(message)
            }
        })
    } catch (error) {
        console.error(error)
    }
}

receivedMsg()