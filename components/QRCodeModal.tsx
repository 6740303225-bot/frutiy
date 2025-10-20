import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';

interface QRCodeModalProps {
  url: string;
  onClose: () => void;
}

const QRCodeModal: React.FC<QRCodeModalProps> = ({ url, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, url, {
        width: 256,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF',
        }
      }, (error) => {
        if (error) console.error(error);
      });
    }
  }, [url]);

  return (
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="relative bg-gray-800 p-8 rounded-2xl shadow-xl border-4 border-yellow-300 flex flex-col items-center gap-6"
        onClick={(e) => e.stopPropagation()} 
      >
        <button 
          onClick={onClose}
          className="absolute -top-4 -right-4 w-12 h-12 bg-red-600 hover:bg-red-700 rounded-full text-white text-2xl font-bold border-4 border-white flex items-center justify-center shadow-lg"
          aria-label="Close QR Code"
        >
          &times;
        </button>
        <h2 className="text-3xl text-white font-bold">Share This Game!</h2>
        <div className="bg-white p-2 rounded-lg">
           <canvas ref={canvasRef} />
        </div>
        <div className="text-center w-full max-w-xs">
            <label htmlFor="shareUrl" className="text-white mb-2 block">Or copy this link:</label>
            <input 
                id="shareUrl"
                type="text" 
                readOnly 
                value={url} 
                className="w-full bg-black/30 text-yellow-300 text-center p-2 rounded border border-white/50"
                onFocus={(e) => e.target.select()}
            />
        </div>
      </div>
    </div>
  );
};

export default QRCodeModal;