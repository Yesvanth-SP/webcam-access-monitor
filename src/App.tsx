import React, { useState } from 'react';
import { Shield, Camera, FileText, Terminal, Copy, Check, Download, ExternalLink, Lock, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

const ProjectFile = ({ name, content, language }: any) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#1e1e1e] rounded-xl border border-white/10 overflow-hidden mb-6 shadow-2xl">
      <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-bottom border-white/5">
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-blue-400" />
          <span className="text-sm font-mono text-gray-300">{name}</span>
        </div>
        <button 
          onClick={handleCopy}
          className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-gray-400 hover:text-white"
          title="Copy to clipboard"
        >
          {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
        </button>
      </div>
      <div className="p-4 overflow-x-auto">
        <pre className="text-xs md:text-sm font-mono text-gray-300 leading-relaxed">
          <code>{content}</code>
        </pre>
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'files'>('overview');

  const files = [
    {
      name: 'monitor.py',
      language: 'python',
      content: `import cv2
import time
import datetime
import os

# Configuration
LOG_FILE = "logs.txt"
CHECK_INTERVAL = 2  # Seconds between checks

def log_event(message):
    """Logs an event with a timestamp to the log file."""
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    log_entry = f"[{timestamp}] - {message}\\n"
    
    with open(LOG_FILE, "a") as f:
        f.write(log_entry)
    print(f"{log_entry.strip()}")

def is_camera_busy():
    """
    Checks if the webcam is currently being used by another process.
    """
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        return True
    cap.release()
    return False

def main():
    print("*" * 40)
    print("   WEBCAM ACCESS MONITOR (Cybersecurity Tool)   ")
    print("*" * 40)
    print(f"[*] Monitoring started. Checking every {CHECK_INTERVAL} seconds.")
    
    was_busy = False
    try:
        while True:
            busy = is_camera_busy()
            if busy and not was_busy:
                log_event("ALERT: Webcam is being accessed!")
                was_busy = True
            elif not busy and was_busy:
                log_event("Webcam released.")
                was_busy = False
            time.sleep(CHECK_INTERVAL)
    except KeyboardInterrupt:
        print("\\n[*] Monitor stopped by user.")

if __name__ == "__main__":
    main()`
    },
    {
      name: 'requirements.txt',
      language: 'text',
      content: 'opencv-python'
    },
    {
      name: 'README.md',
      language: 'markdown',
      content: `# Webcam Access Monitor

A beginner-friendly cybersecurity tool designed to detect when your system's webcam is being accessed.

## 🛡️ Cybersecurity Importance
Webcam hacking is a serious privacy threat. Malware can silently activate your camera to spy on you.

## 🚀 Features
- Real-time Monitoring
- Visual Alerts
- Logging to logs.txt

## 🛠️ Installation
1. Install Python 3.x
2. pip install -r requirements.txt
3. python monitor.py`
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-blue-500/30">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-600/20">
              <Shield size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Webcam Access Monitor</h1>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">Cybersecurity Project</p>
            </div>
          </div>
          <nav className="flex gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'overview' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              Overview
            </button>
            <button 
              onClick={() => setActiveTab('files')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'files' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              Project Files
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {activeTab === 'overview' ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            {/* Hero Section */}
            <section className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
                  <Lock size={12} /> Privacy Protection
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
                  Stop Silent <span className="text-blue-500">Spying</span>.
                </h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  A desktop security tool for beginners to monitor webcam activity and detect potential "camfecting" attempts by malicious software.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setActiveTab('files')}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20"
                  >
                    Get the Code <Terminal size={18} />
                  </button>
                  <div className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-gray-300 font-medium">
                    Python 3.x Required
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-blue-600/20 blur-3xl rounded-full opacity-50 animate-pulse" />
                <div className="relative bg-[#151515] border border-white/10 rounded-2xl p-8 shadow-2xl">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Live Monitor Simulation</div>
                  </div>
                  <div className="space-y-4 font-mono text-sm">
                    <div className="text-gray-500">[*] Starting Webcam Access Monitor...</div>
                    <div className="text-gray-500">[*] Monitoring... Press Ctrl+C to stop.</div>
                    <motion.div 
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-red-400 flex items-center gap-2"
                    >
                      <AlertTriangle size={16} /> [!] ALERT: Webcam is being accessed!
                    </motion.div>
                    <div className="text-blue-400">[*] Log entry created in logs.txt</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Why it matters */}
            <section className="grid sm:grid-cols-3 gap-6">
              {[
                { title: 'Privacy First', desc: 'Prevent hackers from watching you through your own hardware.', icon: Shield },
                { title: 'Real-time Alerts', desc: 'Get instant feedback the moment your camera is activated.', icon: Camera },
                { title: 'Activity Logs', desc: 'Keep a history of every time your camera was used.', icon: FileText },
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-colors group">
                  <item.icon className="text-blue-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </section>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Project Files</h2>
              <div className="text-sm text-gray-400 flex items-center gap-2">
                <Download size={14} /> Copy these files to your VS Code project
              </div>
            </div>
            
            {files.map((file, i) => (
              <ProjectFile key={i} name={file.name} content={file.content} language={file.language} />
            ))}

            <div className="bg-blue-600/10 border border-blue-500/20 rounded-2xl p-6 flex items-start gap-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <ExternalLink size={20} />
              </div>
              <div>
                <h3 className="font-bold mb-1">Ready to use in VS Code?</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  1. Create a folder named <code className="text-blue-400">webcam-monitor</code>.<br />
                  2. Create the files above inside that folder.<br />
                  3. Open the folder in VS Code and run <code className="text-blue-400">python monitor.py</code>.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </main>

      <footer className="border-t border-white/10 py-12 mt-12 bg-black/30">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-gray-500 text-sm">
            Built for Cybersecurity Awareness & Education.
          </p>
        </div>
      </footer>
    </div>
  );
}
