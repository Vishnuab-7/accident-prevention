
import React, { useRef, useState, useEffect } from 'react';
import { analyzeTrafficImage } from '../services/geminiService';
import { VisionDetection } from '../types';

const Vision: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [detections, setDetections] = useState<VisionDetection[]>([]);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const startCamera = async () => {
    setCameraError(null);
    try {
      // Use more flexible constraints to avoid errors on devices without an 'environment' camera
      const constraints = {
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        // Wait for video to be ready
        videoRef.current.onloadedmetadata = () => {
          setCameraActive(true);
        };
      }
    } catch (err: any) {
      console.error("Camera access error:", err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setCameraError("Camera access denied. Please enable camera permissions in your browser settings and try again.");
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setCameraError("No camera found on this device.");
      } else {
        setCameraError(`Camera error: ${err.message || 'Permission dismissed or hardware error'}`);
      }
      setCameraActive(false);
    }
  };

  const captureAndAnalyze = async () => {
    if (!canvasRef.current || !videoRef.current || !cameraActive) return;
    
    setAnalyzing(true);
    const canvas = canvasRef.current;
    const video = videoRef.current;
    
    // Ensure canvas matches video dimensions
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0);
      const base64 = canvas.toDataURL('image/jpeg', 0.8).split(',')[1];
      
      try {
        const results = await analyzeTrafficImage(base64);
        setDetections(results);
      } catch (err) {
        console.error("Analysis failed", err);
      } finally {
        setAnalyzing(false);
      }
    }
  };

  useEffect(() => {
    // Attempt auto-start, but gracefully handle failures
    startCamera();
    
    return () => {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  return (
    <div className="p-8 h-full flex flex-col space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-white">Advanced Computer Vision</h1>
        <p className="text-slate-400">Deep learning analysis for real-time hazard identification.</p>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-0">
        <div className="relative bg-black rounded-3xl overflow-hidden shadow-2xl border border-slate-800 flex items-center justify-center group">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted
            className={`w-full h-full object-cover transition-opacity duration-500 ${cameraActive ? 'opacity-100' : 'opacity-0'}`}
          />
          <canvas ref={canvasRef} className="hidden" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
          
          {cameraActive && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-4">
              <button 
                onClick={captureAndAnalyze}
                disabled={analyzing}
                className={`px-8 py-3 rounded-full font-bold shadow-xl transition-all flex items-center space-x-2 ${
                  analyzing ? 'bg-slate-700 text-slate-400 cursor-not-allowed' : 'bg-white text-black hover:bg-slate-200 active:scale-95'
                }`}
              >
                {analyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-400 border-t-slate-800 rounded-full animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Capture Snapshot</span>
                  </>
                )}
              </button>
            </div>
          )}

          {(!cameraActive || cameraError) && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/90 backdrop-blur-sm p-8">
              <div className="text-center space-y-6 max-w-md">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto ${cameraError ? 'bg-rose-500/20 text-rose-500' : 'bg-slate-800 text-slate-500'}`}>
                  {cameraError ? (
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  ) : (
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{cameraError ? 'Permission Required' : 'Initialize Vision System'}</h3>
                  <p className="text-slate-400 font-medium">
                    {cameraError || "Camera access is needed to perform real-time traffic hazard identification and object detection."}
                  </p>
                </div>
                <button 
                  onClick={startCamera} 
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/20"
                >
                  {cameraError ? 'Retry Camera Access' : 'Enable Camera'}
                </button>
              </div>
            </div>
          )}

          {/* HUD Overlay */}
          {cameraActive && (
            <div className="absolute top-6 left-6 flex items-center space-x-2 bg-black/40 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black tracking-widest text-white uppercase">Live Telemetry Feed</span>
            </div>
          )}
        </div>

        <div className="flex flex-col space-y-6">
          <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-6 flex-1 flex flex-col overflow-hidden">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <svg className="w-5 h-5 mr-2 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Analysis Results
            </h3>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-2">
              {detections.length > 0 ? (
                detections.map((d, i) => (
                  <div key={i} className={`p-4 rounded-2xl border transition-all duration-300 animate-in fade-in slide-in-from-right-4 ${d.isHazard ? 'bg-rose-500/10 border-rose-500/30 shadow-lg shadow-rose-500/5' : 'bg-slate-700/30 border-slate-700'}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-white font-bold">{d.object}</h4>
                        <div className="flex items-center mt-1">
                          <span className="text-xs text-slate-400 mr-2">Confidence:</span>
                          <span className={`text-xs font-bold ${d.confidence > 0.8 ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {(d.confidence * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                      {d.isHazard && (
                        <span className="bg-rose-500 text-white text-[10px] font-black px-2 py-0.5 rounded animate-pulse">HAZARD</span>
                      )}
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-700/50">
                      <p className="text-xs text-slate-300 flex items-start">
                        <svg className="w-4 h-4 mr-2 text-indigo-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>
                          <span className="font-semibold text-slate-400 mr-1">Action Protocol:</span>
                          {d.actionRequired}
                        </span>
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-slate-500">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                  </div>
                  <p className="text-slate-500 text-sm max-w-[200px]">Capture a system snapshot to trigger automated vision analysis and hazard verification.</p>
                </div>
              )}
            </div>
          </div>
          
          <div className="bg-indigo-600 rounded-3xl p-6 shadow-xl shadow-indigo-600/20 relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-lg font-bold text-white mb-2">Automated Incident Detection</h3>
              <p className="text-indigo-100/70 text-sm mb-4 leading-relaxed">
                SafeGuard AI detects collisions, disabled vehicles, and debris instantly. Emergency response times improved by 42%.
              </p>
              <button className="px-4 py-2 bg-white text-indigo-600 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors">
                Enable 24/7 Monitoring
              </button>
            </div>
            <svg className="absolute top-0 right-0 w-32 h-32 text-white/5 -mr-8 -mt-8 group-hover:scale-110 transition-transform duration-700" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vision;
