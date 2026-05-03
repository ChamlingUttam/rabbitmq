import amqp from "amqplib"

const normalReceived = async ()=>{

    try {
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        await channel.assertQueue("normal_user",{durable:true})

        await channel.consume("normal_user",(message)=>{
            if(message !==null){
                console.log("message for normal user is received",message)
                channel.ack(message)

            }
        })
    } catch (error) {
        console.error(error)
    }
}

normalReceived()