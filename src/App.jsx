import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Don't believe every picture</h1>
      <p>Classroom materials for teaching how images get faked and checked.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Use class-provided or synthetic images in lessons.</small></p>
    </main>
  );
}
