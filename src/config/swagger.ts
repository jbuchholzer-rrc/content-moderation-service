import swaggerJSDoc from "swagger-jsdoc";
import swaggerOptions from "./swaggerOptions";

/**
 * Generate Swagger specification from JSDoc comments and configuration
 */
const swaggerSpec = swaggerJSDoc(swaggerOptions);

export default swaggerSpec;
