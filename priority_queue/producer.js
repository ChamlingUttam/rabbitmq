import amqp from "amqplib"

const sendMsg = async()=>{

    try {
        const connection = await amqp.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "priority_exchange"
        const queue = "priority_queue"
        const routingKey = "priority_key"


        await channel.assertExchange(exchange,"direct",{durable:true})

        await channel.assertQueue(queue,{durable:true,arguments:{"x-max-priority":10}})

        await channel.bindQueue(queue,exchange,routingKey)

        const data =[
            {
                msg:"hello",
                priority:1
            },
            {
                msg:"wordl",
                priority:8
            },
            {
                msg:"fj",
                priority:2
            },{
                msg:"dfh",
                priority:2
            }
        ]

        data.map((msg)=>{
            channel.publish(exchange,routingKey,Buffer.from(JSON.stringify(msg.msg)),{priority:msg.priority})
        })

        setTimeout(()=>{
            connection.close()
        },500)

     } catch (error) {
        console.log(error)
    }
}

sendMsg()