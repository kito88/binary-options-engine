import { useEffect, useState, useRef } from 'react';
import * as signalR from '@microsoft/signalr';
import ChartComponent from './ChartComponent';

function App() {
  const [priceData, setPriceData] = useState({ asset: 'BTC/USD', price: 0, timestamp: new Date().toISOString() });
  const [connected, setConnected] = useState(false);
  
  // Estados Financeiros e de Ordem
  const [balance, setBalance] = useState(10000.00); // Saldo inicial de R$ 10k
  const [activeOrder, setActiveOrder] = useState(null);
  const [message, setMessage] = useState("");

  // Referência para o áudio
  const winAudio = useRef(new Audio('https://www.myinstants.com/media/sounds/ka-ching.mp3'));
  const lossAudio = useRef(new Audio('https://www.myinstants.com/media/sounds/wrong-answer-sound-effect.mp3')); // Novo som de Loss
  
  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl("http://localhost:5296/priceHub")
      .withAutomaticReconnect()
      .build();

    const startConnection = async () => {
      try {
        await connection.start();
        setConnected(true);
        connection.on("ReceivePriceUpdate", (data) => setPriceData(data));
      } catch (err) { console.error(err); }
    };

    if (connection.state === "Disconnected") startConnection();
    return () => { if (connection.state === "Connected") connection.stop(); };
  }, []);

  useEffect(() => {
    if (activeOrder && activeOrder.timeLeft > 0) {
      const timer = setTimeout(() => {
        setActiveOrder({ ...activeOrder, timeLeft: activeOrder.timeLeft - 1 });
      }, 1000);
      return () => clearTimeout(timer);
    } else if (activeOrder && activeOrder.timeLeft === 0) {
      // Calcular Resultado
      const win = activeOrder.type === 'CALL' 
        ? priceData.price > activeOrder.entryPrice 
        : priceData.price < activeOrder.entryPrice;
      
      if (win) {
        setBalance(prev => prev + 85.00); 
        winAudio.current.play(); // Toca Ka-ching!
        setMessage("🚀 WIN! +R$ 85,00");
      } else {
        setBalance(prev => prev - 100.00); 
        lossAudio.current.play(); // TOCA O NOVO SOM DE LOSS AQUI!
        setMessage("📉 LOSS! -R$ 100,00");
      }
      
      setActiveOrder(null);
      setTimeout(() => setMessage(""), 3000);
    }
  }, [activeOrder, priceData.price]);

  const handleTrade = (type) => {
    if (activeOrder || balance < 100) return;
    setActiveOrder({
      type,
      entryPrice: priceData.price,
      timeLeft: 5 // Reduzi para 5s para o teste ser mais rápido
    });
  };

  return (
    <div style={{ backgroundColor: '#131722', minHeight: '100vh', color: 'white', padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <div>
          <h2 style={{ margin: 0, color: '#d1d4dc' }}>Trade Station Pro</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '14px', color: '#848e9c' }}>{priceData.asset}</span>
            {/* O PREÇO VOLTOU AQUI: */}
            <span style={{ 
              fontSize: '20px', 
              fontWeight: 'bold', 
              color: '#00ff00', 
              fontFamily: 'monospace',
              textShadow: '0 0 10px rgba(0, 255, 0, 0.3)' 
            }}>
              ${priceData.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
        
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '12px', color: '#848e9c' }}>SALDO EM CONTA</div>
          <div style={{ fontSize: '28px', color: '#fff', fontWeight: 'bold' }}>
            R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
          <div style={{ color: message.includes("WIN") ? '#00ff00' : '#ff5252', fontWeight: 'bold', height: '20px', fontSize: '14px' }}>
            {message}
          </div>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '20px' }}>
        <main style={{ border: '1px solid #2b2b43', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#131722' }}>
          {connected ? <ChartComponent data={priceData} /> : <div style={{ padding: '20px' }}>Conectando...</div>}
        </main>

        <aside style={{ backgroundColor: '#1e222d', padding: '20px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ fontSize: '12px', color: '#848e9c' }}>VALOR DA OPERAÇÃO</label>
            <div style={{ fontSize: '20px', padding: '10px', borderBottom: '1px solid #2b2b43' }}>R$ 100,00</div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
             {activeOrder ? (
               <div style={{ border: '1px solid #ffeb3b', padding: '15px', borderRadius: '8px' }}>
                  <div style={{ color: '#ffeb3b', fontSize: '12px' }}>OPERANDO {activeOrder.type}</div>
                  <div style={{ fontSize: '24px' }}>{activeOrder.timeLeft}s</div>
                  <div style={{ fontSize: '12px' }}>Entrada: {activeOrder.entryPrice.toFixed(2)}</div>
               </div>
             ) : (
               <span style={{ color: '#848e9c' }}>Aguardando oportunidade...</span>
             )}
          </div>

          <button 
            onClick={() => handleTrade('CALL')}
            disabled={!!activeOrder}
            style={{ backgroundColor: '#26a69a', color: 'white', border: 'none', padding: '20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>
            SUBIR (CALL)
          </button>
          <button 
            onClick={() => handleTrade('PUT')}
            disabled={!!activeOrder}
            style={{ backgroundColor: '#ef5350', color: 'white', border: 'none', padding: '20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>
            DESCER (PUT)
          </button>
        </aside>
      </div>
    </div>
  );
}

export default App;