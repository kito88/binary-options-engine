using BinaryOptions.Api.Hubs;
using BinaryOptions.Api.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSignalR();
builder.Services.AddHostedService<PriceSimulationService>(); // Ativa o simulador
builder.Services.AddCors(); // Importante para o Frontend conseguir conectar

var app = builder.Build();

// Configuração de CORS para permitir que seu futuro React/Flutter acesse o Hub
app.UseCors(policy => policy
    .AllowAnyHeader()
    .AllowAnyMethod()
    .SetIsOriginAllowed(origin => true)
    .AllowCredentials());

app.MapHub<PriceHub>("/priceHub"); // Rota do SignalR

app.Run();
