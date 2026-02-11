import React, { createContext, useContext, useCallback, useMemo, useState } from "react";
import { useConversation } from "@elevenlabs/react";

const VoiceContext = createContext();

export const VoiceProvider = ({ children }) => {
  const [err, setErr] = useState(null);
  const [loadingUrl, setLoadingUrl] = useState(false);

  const API_BASE = useMemo(() => {
    return import.meta.env.VITE_API_BASE || "https://at-voicebot-website.archietech.co";
  }, []);

  const conversation = useConversation({
    onConnect: () => setErr(null),
    onError: (e) => {
      console.error("Conversation error:", e);
      setErr("Voice session error. Please try again.");
    },
  });

  const startCall = useCallback(async () => {
    try {
      setErr(null);
      setLoadingUrl(true);
      await navigator.mediaDevices.getUserMedia({ audio: true });

      const resp = await fetch(`${API_BASE}/api/signed-url`);
      if (!resp.ok) throw new Error("Failed to fetch signed URL");
      
      const { signedUrl } = await resp.json();
      await conversation.startSession({ signedUrl });
    } catch (e) {
      setErr(e?.message || "Unable to start voice call");
    } finally {
      setLoadingUrl(false);
    }
  }, [API_BASE, conversation]);

  const endCall = useCallback(() => conversation.endSession(), [conversation]);

  const value = {
    startCall,
    endCall,
    status: conversation.status,
    isSpeaking: conversation.isSpeaking,
    loading: loadingUrl || conversation.status === "connecting",
    err
  };

  return <VoiceContext.Provider value={value}>{children}</VoiceContext.Provider>;
};

export const useVoice = () => useContext(VoiceContext);