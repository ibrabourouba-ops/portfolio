import { useEffect, useRef, useState } from "react";

export function Camera() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [stream, setStream] = useState(null);
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      const media = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
        },
        audio: false,
      });

      setStream(media);

      if (videoRef.current) {
        videoRef.current.srcObject = media;
      }
    } catch (err) {
      alert("Unable to access camera.");
      console.error(err);
    }
  };

  const stopCamera = () => {
    if (!stream) return;

    stream.getTracks().forEach(track => track.stop());

    setStream(null);

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const capture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(video, 0, 0);

    const image = canvas.toDataURL("image/png");

    setPhoto(image);
  };

  return (
    <section
      id="camera"
      className="min-h-screen flex items-center justify-center bg-black px-6 py-24"
    >
      <div className="w-full max-w-5xl rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

        <h2 className="text-5xl font-bold text-white text-center mb-4">
          AI Camera
        </h2>

        <p className="text-center text-gray-400 mb-10">
          Access your camera and capture a high-quality image directly from your browser.
        </p>

        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full rounded-2xl border border-white/10 shadow-2xl"
        />

        <canvas
          ref={canvasRef}
          className="hidden"
        />

        <div className="flex flex-wrap justify-center gap-4 mt-8">

          <button
            onClick={startCamera}
            className="px-8 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition text-white font-semibold"
          >
            Start Camera
          </button>

          <button
            onClick={capture}
            className="px-8 py-3 rounded-xl bg-green-500 hover:bg-green-400 transition text-white font-semibold"
          >
            Capture
          </button>

          <button
            onClick={stopCamera}
            className="px-8 py-3 rounded-xl bg-red-500 hover:bg-red-400 transition text-white font-semibold"
          >
            Stop Camera
          </button>

        </div>

        {photo && (
          <div className="mt-10">

            <h3 className="text-white text-xl mb-4">
              Captured Image
            </h3>

            <img
              src={photo}
              alt="Captured"
              className="rounded-2xl border border-white/10 shadow-xl"
            />

            <a
              href={photo}
              download="capture.png"
              className="inline-block mt-6 px-8 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 transition text-white font-semibold"
            >
              Download Image
            </a>

          </div>
        )}

      </div>
    </section>
  );
}