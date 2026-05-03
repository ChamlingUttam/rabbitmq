import amqp from "amqplib"

const sendData = async(routingKey, message)=>{

    try {

        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "notification_exchange"
        const exchangeType = "topic"

        await channel.assertExchange(exchange,exchangeType,{durable:true})

        channel.publish(exchange,routingKey,Buffer.from(JSON.stringify(message)),{persistent:true})
        console.log("message was sent")

        setTimeout(()=>{
            connection.close()
        },500)
        
    } catch (error) {
        console.error(error)
    }


}

sendData("order.placed",{orderId:1,status:"placed"})
sendData("payment.process",{orderId:2,status:"processed"})


//here order.placed and payment.process is routing key and other object is message
