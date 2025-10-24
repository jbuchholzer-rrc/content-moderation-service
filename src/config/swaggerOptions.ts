import { Options } from "swagger-jsdoc";

/**
 * Swagger/OpenAPI configuration options
 */
const swaggerOptions: Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Content Moderation Service API",
            version: "1.0.0",
            description:
                "API service for content moderation and user management. This API allows you to manage posts, moderate content, flag users, and retrieve moderation statistics.",
            contact: {
                name: "API Support",
                email: "support@contentmoderation.com",
            },
            license: {
                name: "MIT",
                url: "https://opensource.org/licenses/MIT",
            },
        },
        servers: [
            {
                url: "http://localhost:3000",
                description: "Development server",
            },
            {
                url: "https://api.contentmoderation.com",
                description: "Production server",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                    description: "Enter your bearer token in the format: Bearer <token>",
                },
            },
            schemas: {
                Post: {
                    type: "object",
                    properties: {
                        id: {
                            type: "string",
                            description: "Unique identifier for the post",
                            example: "123",
                        },
                        content: {
                            type: "string",
                            description: "The content of the post",
                            example: "Sample post content here...",
                        },
                        author: {
                            type: "string",
                            description: "Author ID or name",
                            example: "user456",
                        },
                        isFlagged: {
                            type: "boolean",
                            description: "Whether the post has been flagged for moderation",
                            example: false,
                        },
                        createdAt: {
                            type: "string",
                            format: "date-time",
                            description: "Timestamp when the post was created",
                            example: "2023-10-01T12:34:56Z",
                        },
                        updatedAt: {
                            type: "string",
                            format: "date-time",
                            description: "Timestamp when the post was last updated",
                            example: "2023-10-02T08:00:00Z",
                        },
                    },
                },
                UserProfile: {
                    type: "object",
                    properties: {
                        id: {
                            type: "string",
                            description: "Unique identifier for the user",
                            example: "789",
                        },
                        username: {
                            type: "string",
                            description: "Username of the user",
                            example: "sampleUser123",
                        },
                        bio: {
                            type: "string",
                            description: "User biography",
                            example: "This is a sample bio for the user profile.",
                        },
                        isFlagged: {
                            type: "boolean",
                            description: "Whether the user has been flagged",
                            example: false,
                        },
                        joinedAt: {
                            type: "string",
                            format: "date-time",
                            description: "Timestamp when the user joined",
                            example: "2023-01-15T09:00:00Z",
                        },
                        postsCount: {
                            type: "integer",
                            description: "Total number of posts by the user",
                            example: 45,
                        },
                    },
                },
                FlaggedContentStats: {
                    type: "object",
                    properties: {
                        totalFlaggedPosts: {
                            type: "integer",
                            description: "Total number of flagged posts",
                            example: 120,
                        },
                        totalFlaggedUsers: {
                            type: "integer",
                            description: "Total number of flagged users",
                            example: 15,
                        },
                        mostCommonFlagReason: {
                            type: "string",
                            description: "Most common reason for flagging",
                            example: "Spam",
                        },
                        flaggedContentByCategory: {
                            type: "object",
                            properties: {
                                spam: {
                                    type: "integer",
                                    description: "Number of spam flags",
                                    example: 75,
                                },
                                hateSpeech: {
                                    type: "integer",
                                    description: "Number of hate speech flags",
                                    example: 30,
                                },
                                inappropriateContent: {
                                    type: "integer",
                                    description: "Number of inappropriate content flags",
                                    example: 15,
                                },
                            },
                        },
                    },
                },
                ModerationAction: {
                    type: "object",
                    properties: {
                        id: {
                            type: "string",
                            description: "Post ID that was moderated",
                            example: "123",
                        },
                        status: {
                            type: "string",
                            description: "Moderation status",
                            example: "Moderated",
                        },
                        actionTaken: {
                            type: "string",
                            description: "Description of the action taken",
                            example: "Content flagged and hidden",
                        },
                        moderatedAt: {
                            type: "string",
                            format: "date-time",
                            description: "Timestamp when moderation occurred",
                            example: "2023-10-03T14:30:00Z",
                        },
                    },
                },
                FlagUserRequest: {
                    type: "object",
                    properties: {
                        reason: {
                            type: "string",
                            description: "Reason for flagging the user",
                            example: "Spam",
                            enum: ["Spam", "Hate Speech", "Inappropriate Content", "Other"],
                        },
                    },
                },
                FlagUserResponse: {
                    type: "object",
                    properties: {
                        userId: {
                            type: "string",
                            description: "ID of the flagged user",
                            example: "789",
                        },
                        reason: {
                            type: "string",
                            description: "Reason for flagging",
                            example: "Spam",
                        },
                        flaggedAt: {
                            type: "string",
                            format: "date-time",
                            description: "Timestamp when the user was flagged",
                            example: "2023-10-03T15:00:00Z",
                        },
                    },
                },
                SuccessResponse: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            description: "Success message",
                            example: "Operation completed successfully",
                        },
                        data: {
                            type: "object",
                            description: "Response data",
                        },
                    },
                },
                ErrorResponse: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            description: "Error message",
                            example: "An error occurred",
                        },
                        error: {
                            type: "string",
                            description: "Detailed error description",
                            example: "Invalid request parameters",
                        },
                    },
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: ["./src/api/v1/routes/*.ts"], // Path to the API routes
};

export default swaggerOptions;
