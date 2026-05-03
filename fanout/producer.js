import amqp from 'amqplib'

const sendData = async(product)=>{

    try {
        
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "fanout_exchange"

        //this can be directly  pass to channel.assertExchange() 
        // const exchangeType = "fanout"

        await channel.assertExchange(exchange,"fanout",{durable:true})

        const message= product

        channel.publish(exchange,"",Buffer.from(JSON.stringify(message)),{persistent:true})

        setTimeout(()=>{
            connection.close()
        },500)
    } catch (error) {
        console.error(error)
    }
}

sendData({id:1,product:"iphone",price:"$1234"})