import amqp from "amqplib"

const sendData = async(headers,message)=>{

    try {
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "header_exchange"

        await channel.assertExchange(exchange,"headers",{durable:true})

        channel.publish(exchange,"",Buffer.from(JSON.stringify(message)),{persistent:true,headers})

        console.log("data is sent")

        setTimeout(()=>{
            connection.close()
        },500)
    } catch (error) {
        console.error(error)
    }

}

sendData({"x-match":"all","notification_type":"new_video","content_type":"video"},"new video is out ")
sendData({"x-match":"all","notification_type":"live_video","content_type":"live"},"xyz is streaming now ")
sendData({"x-match":"any","notification_type_comment":"comment","content_type":"vlog"},"xyz mention you ")
sendData({"x-match":"any","notification_type_like":"like","content_type":"vlog"},"xyz like your activity  ")
