import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { Controls } from "./Controls";
import { useStore } from "../state/store";
import { MockGenerator } from "../data/mockGenerator";
import type { Message } from "../state/types";

function App() {
  const { collective, config, userEmotions, pace, setSession, setConfig, setUserEmotions, setPace } = useStore();
  const genRef = useRef<MockGenerator | null>(null);

  async function broadcast() {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) return;
    const msg: Message = { type: "STATE_UPDATE", collective, config };
    chrome.tabs.sendMessage(tab.id, msg).catch(() => {});
  }

  useEffect(() => {
    const gen = new MockGenerator((s) => setSession(s));
    genRef.current = gen;
    gen.start(pace, userEmotions);
    return () => gen.stop();
  }, []);

  useEffect(() => {
    genRef.current?.setPace(pace);
  }, [pace]);

  useEffect(() => {
    if (userEmotions.length > 0) genRef.current?.seekToUser(userEmotions);
  }, [userEmotions]);

  useEffect(() => {
    broadcast();
  }, [collective, config]);

  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      <Controls
        config={config}
        userEmotions={userEmotions}
        pace={pace}
        onConfigChange={setConfig}
        onUserEmotionsChange={setUserEmotions}
        onPaceChange={setPace}
      />
    </div>
  );
}

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
