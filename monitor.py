import cv2
import time
import datetime
import os

# Configuration
LOG_FILE = "logs.txt"
CHECK_INTERVAL = 2  # Seconds between checks

def log_event(message):
    """Logs an event with a timestamp to the log file."""
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    log_entry = f"[{timestamp}] - {message}\n"
    
    with open(LOG_FILE, "a") as f:
        f.write(log_entry)
    print(f"{log_entry.strip()}")

def is_camera_busy():
    """
    Checks if the webcam is currently being used by another process.
    In OpenCV, if we try to open a camera that is already in use, 
    it will usually return False or fail to open.
    """
    # Try to open the camera (index 0 is usually the default webcam)
    cap = cv2.VideoCapture(0)
    
    if not cap.isOpened():
        # If it's not opened, it might be in use by another app
        return True
    
    # If we successfully opened it, it was NOT in use.
    # We release it immediately so we don't block it ourselves.
    cap.release()
    return False

def main():
    print("*" * 40)
    print("   WEBCAM ACCESS MONITOR (Cybersecurity Tool)   ")
    print("*" * 40)
    print(f"[*] Monitoring started. Checking every {CHECK_INTERVAL} seconds.")
    print("[*] Press Ctrl+C to exit.")
    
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
        print("\n[*] Monitor stopped by user.")
    except Exception as e:
        print(f"\n[!] An error occurred: {e}")

if __name__ == "__main__":
    main()
