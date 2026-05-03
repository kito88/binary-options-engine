using BinaryOptions.Api.Hubs;
using Microsoft.AspNetCore.SignalR;

namespace BinaryOptions.Api.Services
{
    public class PriceSimulationService : BackgroundService
    {
        private readonly IHubContext<PriceHub> _hubContext;
        private readonly Random _random = new();
        private double _currentPrice = 65000.00; // Preço inicial fictício (BTC)

        public PriceSimulationService(IHubContext<PriceHub> hubContext)
        {
            _hubContext = hubContext;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            while (!stoppingToken.IsCancellationRequested)
            {
                // Simula uma variação de preço
                double change = (_random.NextDouble() * 2 - 1) * 2.5; 
                _currentPrice += change;

                // Envia o novo preço para todos os clientes conectados
                await _hubContext.Clients.All.SendAsync("ReceivePriceUpdate", new {
                    Asset = "BTC/USD",
                    Price = Math.Round(_currentPrice, 2),
                    Timestamp = DateTime.UtcNow
                }, stoppingToken);

                // Delay de 1 segundo (ajustável para milissegundos se quiser mais fluidez)
                await Task.Delay(1000, stoppingToken);
            }
        }
    }
}