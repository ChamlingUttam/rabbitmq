import amqp from "amqplib"

const subscribedData = async()=>{

    try {
        
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        await channel.bindQueue("subscribed_user",{durable:true})

        await channel.consume("subscribed_user",(message)=>{
            if(message!==null){
                console.log("message is received by subscribed user",message)
                channel.ack(message)
            }
        })

        
    } catch (error) {
        console.log(error)
    }

}

subscribedData()