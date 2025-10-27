import { useRef, useState } from "react";
import { LiveAPIProvider } from "../../contexts/LiveAPIContext";
import { LiveClientOptions } from "../../types";
import ControlTray from "../../components/control-tray/ControlTray";



const API_KEY = process.env.REACT_APP_GEMINI_API_KEY as string;
if (typeof API_KEY !== "string") {
  throw new Error("set REACT_APP_GEMINI_API_KEY in .env");
}

const apiOptions: LiveClientOptions = {
  apiKey: API_KEY,
};

export function HomePage() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [videoStream, setVideoStream] = useState<MediaStream | null>(null);
  return (
    <div>
      <LiveAPIProvider options={apiOptions}>
        <div className="streaming-console">
          {/* <SidePanel /> */}
          <main>
            {/* <div className="main-app-area"> */}
            {/* APP goes here */}
            {/* <Altair /> */}
            {/* <video
                    className={cn("stream", {
                      hidden: !videoRef.current || !videoStream,
                    })}
                    ref={videoRef}
                    autoPlay
                    playsInline
                  />
                </div> */}

            <ControlTray
              videoRef={videoRef}
              supportsVideo={true}
              onVideoStreamChange={setVideoStream}
              enableEditingSettings={true}
            >
              {/* put your own buttons here */}
            </ControlTray>
          </main>
        </div>
      </LiveAPIProvider>
    </div>
  );
}
