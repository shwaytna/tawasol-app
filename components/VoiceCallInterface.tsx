
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import { 
  MicrophoneIcon, 
  PhoneXMarkIcon, 
  SpeakerWaveIcon, 
  VideoCameraIcon,
  ChevronDownIcon
} from '@heroicons/react/24/solid';

interface Props {
  onEnd: () => void;
}

const VoiceCallInterface: React.FC<Props> = ({ onEnd }) => {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState('جاري الاتصال...');
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const outAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const streamRef = useRef<MediaStream | null>(null);
  const sessionPromiseRef = useRef<Promise<any> | null>(null);

  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  };

  const encode = (bytes: Uint8Array) => {
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const decodeAudioData = async (data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number) => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  };

  const startCall = async () => {
    try {
      setIsActive(true);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            setStatus('مكالمة مشفرة تماماً');
            const source = audioContextRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const int16 = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) int16[i] = inputData[i] * 32768;
              const pcmBlob = { 
                data: encode(new Uint8Array(int16.buffer)), 
                mimeType: 'audio/pcm;rate=16000' 
              };
              sessionPromise.then(session => session.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextRef.current!.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && outAudioContextRef.current) {
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outAudioContextRef.current.currentTime);
              const audioBuffer = await decodeAudioData(decode(base64Audio), outAudioContextRef.current, 24000, 1);
              const source = outAudioContextRef.current.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outAudioContextRef.current.destination);
              source.onended = () => sourcesRef.current.delete(source);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }
            if (message.serverContent?.interrupted) {
              for (const source of sourcesRef.current) source.stop();
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onclose: () => onEnd(),
          onerror: (e) => console.error('Live API Error:', e)
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } } },
          systemInstruction: 'أنت صديق يتحدث باللغة العربية بلهجة ودية. أجب صوتياً فقط.',
        },
      });
      sessionPromiseRef.current = sessionPromise;
    } catch (e) { console.error(e); onEnd(); }
  };

  useEffect(() => {
    startCall();
    return () => {
      streamRef.current?.getTracks().forEach(track => track.stop());
      audioContextRef.current?.close();
      outAudioContextRef.current?.close();
      sessionPromiseRef.current?.then(session => session.close());
    };
  }, []);

  return (
    <div className="flex flex-col h-full bg-[#4C1D95] text-white overflow-hidden">
      {/* Upper Section - Deep Purple */}
      <div className="flex flex-col items-center pt-16 flex-1 bg-gradient-to-b from-[#5B21B6] to-[#4C1D95]">
        <div className="absolute top-4 left-4">
          <ChevronDownIcon className="w-6 h-6 opacity-70" />
        </div>
        <div className="mb-8">
          <img 
            src="https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d47353046551606a546c.svg" 
            className="w-24 h-24 rounded-full bg-white/20 p-4 border-2 border-white/30"
            alt="Gemini AI"
          />
        </div>
        <h2 className="text-2xl font-bold mb-2">Gemini AI</h2>
        <p className="text-sm opacity-80">{status}</p>
      </div>

      {/* Bottom Controls - Purple Accent */}
      <div className="bg-[#5B21B6] p-8 rounded-t-[40px] shadow-2xl">
        <div className="flex justify-around items-center">
          <button className="bg-white/10 p-4 rounded-full hover:bg-white/20 transition-colors">
            <SpeakerWaveIcon className="w-6 h-6" />
          </button>
          <button className="bg-white/10 p-4 rounded-full hover:bg-white/20 transition-colors">
            <VideoCameraIcon className="w-6 h-6" />
          </button>
          <button className="bg-white/10 p-4 rounded-full hover:bg-white/20 transition-colors">
            <MicrophoneIcon className="w-6 h-6" />
          </button>
          <button 
            onClick={onEnd}
            className="bg-red-500 p-4 rounded-full shadow-lg active:scale-95 transition-transform"
          >
            <PhoneXMarkIcon className="w-8 h-8" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VoiceCallInterface;
