<<<<<<< HEAD
# Webcam Access Monitor

A beginner-friendly cybersecurity tool designed to detect when your system's webcam is being accessed by any application. This project helps raise awareness about potential malware or "camfecting" (webcam hacking).

## 🛡️ Cybersecurity Importance
Webcam hacking is a serious privacy threat. Malware can silently activate your camera to spy on you without your knowledge. Monitoring webcam access is a proactive step in securing your digital privacy.

## 🚀 Features
- **Real-time Monitoring**: Checks webcam status every few seconds.
- **Visual Alerts**: Notifies you via the console when the camera is active.
- **Logging**: Records every access event with a timestamp in `logs.txt`.
- **Beginner Friendly**: Simple Python code using the popular OpenCV library.

## 🛠️ Installation Steps
1. **Install Python**: Ensure you have Python 3.x installed on your system.
2. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

## 🏃 How to Run
1. Open your terminal or command prompt.
2. Navigate to the project folder.
3. Run the monitor:
   ```bash
   python monitor.py
   ```

## 📝 Example Output
```text
[*] Starting Webcam Access Monitor...
[*] Monitoring... Press Ctrl+C to stop.
[!] ALERT: Webcam is being accessed! (2026-03-12 10:15:00)
[*] Webcam released. (2026-03-12 10:15:10)
```

## 📂 Project Structure
- `monitor.py`: The main detection logic.
- `requirements.txt`: List of Python libraries needed.
- `logs.txt`: File where access events are recorded.
- `README.md`: This documentation.
=======
# webcam-access-monitor
>>>>>>> c1ec3ba0c726146045c5c9d504371edf4589db56
