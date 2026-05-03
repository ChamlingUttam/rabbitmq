import amqp from "amqplib"

export const receiveMail = async()=>{

    try {
        
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        await channel.assertQueue("mail_queue",{durable:true})

        channel.consume("mail_queue",(message)=>{
            if(message !== null){
                console.log("received message",message)
                channel.ack(message)
            }
        })
    } catch (error) {
        console.log(error)
    }

}

receiveMail()