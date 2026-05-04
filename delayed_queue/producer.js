// import amqp from "amqplib"

// const sendDealyed = async(batchId,orders,delay)=>{

//     try {
//         const connection = await amqp.connect("amqp://localhost")
//         const channel = await connection.createChannel()

//         const exchange = "delayed_queue_exchange"
//         const queue = "delayed_queue"

//         await channel.assertExchange(exchange,"x-delayed-message",{arguments:{"x-delayed-type":"direct"},})

//         await channel.assertQueue(queue,{durable:true})
//         await channel.bindQueue(queue,exchange,"")

//         const message = JSON.stringify({batchId,orders})

//         channel.publish(exchange,"",Buffer.from(message),{
//             headers:{"x-delay":delay}
//         })

//         console.log("sent batch with orders")

//         setTimeout(()=>{
//             connection.close()
//         },500)

//     } catch (error) {
//         console.error(error)
//     }

// }













import amqp from "amqplib";

const sendDelayed = async (batchId, orders, delay) => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createConfirmChannel();

    const exchange = "delayed_queue_exchange";
    const queue = "delayed_queue";
    const routingKey = "order.delay";

    await channel.assertExchange(exchange, "x-delayed-message", {
      durable: true,
      arguments: { "x-delayed-type": "direct" },
    });

    await channel.assertQueue(queue, { durable: true });
    await channel.bindQueue(queue, exchange, routingKey);

    const message = JSON.stringify({ batchId, orders });

    channel.publish(
      exchange,
      routingKey,
      Buffer.from(message),
      {
        headers: { "x-delay": delay },
        persistent: true,
      },
      (err) => {
        if (err) {
          console.error("Publish failed:", err);
        } else {
          console.log("Message sent with delay");
        }
        connection.close();
      }
    );
  } catch (error) {
    console.error(error);
  }
};

sendDelayed()