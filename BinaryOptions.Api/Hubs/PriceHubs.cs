using Microsoft.AspNetCore.SignalR;

namespace BinaryOptions.Api.Hubs
{
    public class PriceHub : Hub
    {
        // Aqui podemos adicionar métodos para o usuário se inscrever em ativos específicos (ex: BTC/USD)
        public async Task JoinAssetGroup(string assetName)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, assetName);
        }
    }
}