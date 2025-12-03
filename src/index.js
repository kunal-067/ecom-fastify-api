import dotenv from "dotenv";
dotenv.config();
import Fastify from "fastify";

const PORT = process.env.PORT || 3000;
const fastify = Fastify({logger: true});

fastify.get("/", async (request, reply) => {
    return {
        success: true,
        message: "Welcome to Fastify E-commerce API",
        port: PORT
    };
})

fastify.listen({port: PORT}, (err, address) => {
    if (err) {
        fastify.log.error(err);
        process.exit(1);
    }
    fastify.log.info(`Server listening at ${address}`);
});