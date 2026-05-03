import { useEffect, useRef } from 'react';
import { createChart } from 'lightweight-charts';

const ChartComponent = ({ data }) => {
  const chartContainerRef = useRef();
  const chartRef = useRef(null);
  const seriesRef = useRef(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Pequeno delay para garantir que o Windows renderizou a div
    const initChart = setTimeout(() => {
      try {
        if (chartRef.current) return;

        const chart = createChart(chartContainerRef.current, {
          layout: { 
            background: { color: '#131722' }, 
            textColor: '#d1d4dc' 
          },
          grid: { 
            vertLines: { color: '#2b2b43' }, 
            horzLines: { color: '#2b2b43' } 
          },
          width: chartContainerRef.current.clientWidth,
          height: 400,
        });

        // Usando a forma mais genérica de adicionar série para evitar erro de versão
        const series = chart.addAreaSeries({
          lineColor: '#2962FF',
          topColor: '#2962FF',
          bottomColor: 'rgba(41, 98, 255, 0.28)',
          lineWidth: 2,
        });

        chartRef.current = chart;
        seriesRef.current = series;
      } catch (err) {
        console.error("Erro ao inicializar gráfico:", err);
      }
    }, 100);

    const handleResize = () => {
      if (chartRef.current && chartContainerRef.current) {
        chartRef.current.applyOptions({ width: chartContainerRef.current.clientWidth });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(initChart);
      window.removeEventListener('resize', handleResize);
      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    // Só atualiza se tivermos a série e um preço válido
    if (seriesRef.current && data && data.price > 0) {
      try {
        seriesRef.current.update({
          time: Math.floor(new Date(data.timestamp).getTime() / 1000),
          value: data.price,
        });
      } catch (e) {
        // Ignora erros de timestamp duplicado que o SignalR pode enviar
      }
    }
  }, [data]);

  return (
    <div 
      ref={chartContainerRef} 
      style={{ width: '100%', height: '400px', backgroundColor: '#131722' }} 
    />
  );
};

export default ChartComponent;