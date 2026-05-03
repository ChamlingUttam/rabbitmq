import amqp from 'amqplib'

export const sendMail = async()=>{
    try {
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "mail_exchange"
        const routingKey = "send_mail"

        const message = {
            to:"abc@gamil.com",
            from:"bcd@gmail.com",
            subject:"learn",
            body:"live to learn"
        }

        // create a exchange path to queue
        //assertExchange(exchangeName,typeOfExchange,durable)
        await channel.assertExchange(exchange, "direct",{durable:true})

        //creating queue
        // assertQueue(nameOfaQueue,durable)
        await channel.assertQueue("mail_queue",{durable:true})

        //binding(connecting) exchange with queue with the help of routingKey
        // bindQueue("nameOfaQueue",with_Whom_it_want_to_exchange,Which_routing_key_will_it_use)
        await channel.bindQueue("mail_queue",exchange,routingKey)

        //sending data to consumer
        //publish(producer_send_data_to_exchange_so_it_can_create_connection_with_queue, which_routing_key_will_it_use,data_in_json_formate)
        channel.publish(exchange,routingKey,Buffer.from(JSON.stringify(message)),{persistent:true})


        console.log("message was sent",message)

        //closing the connection of rabbitMq
        setTimeout(()=>{
            connection.close()
        },500)






    } catch (error) {
        console.error(error)
    }
}

sendMail()