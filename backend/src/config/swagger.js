import swaggerUi from "swagger-ui-express";
import swaggerDocument from "../../swagger.json" assert { type: "json" };

/**
 * Configuração do Swagger para documentação da API
 * Rota padrão: http://localhost:4000/api-docs
 */
export function setupSwagger(app) {
  app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument, {
      explorer: true,
      customCss: `
        .swagger-ui .topbar { background-color: #198754; }
        .swagger-ui .topbar a { color: white; font-weight: bold; }
      `,
      customSiteTitle: "Sistema de Turmas e Matrículas – HelpTech Antunes"
    })
  );
}
