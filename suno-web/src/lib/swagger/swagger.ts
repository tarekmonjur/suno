import { createSwaggerSpec } from 'next-swagger-doc';

export const getApiDocs = async () => {
  const spec = createSwaggerSpec({
    apiFolder: 'src/app/api', // define api folder under app folder
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'Suno API Docs',
        version: '1.0',
        description:
          'This api docs serve the purpose of the API support for web UI and mobile app',
        contact: {
          name: 'Suno API Support',
          url: process.env.NEXT_PUBLIC_API_URL,
          email: 'sunoapp92@gmail.com',
        },
      },
      components: {
        securitySchemes: {
          BearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
          },
        },
      },
      security: [],
      servers: [
        {
          url: `${process.env.NEXT_PUBLIC_API_URL}`,
          description: 'suno api server',
        },
      ],
    },
    schemaFolders: ['src/lib/swagger'],
  });
  return spec;
};
