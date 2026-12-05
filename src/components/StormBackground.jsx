export default function StormBackground() {
  return (
    <>
  <div id="stormWrap" aria-hidden="true">
    <video id="stormVideo" autoPlay muted loop playsInline preload="auto">
      <source src="/assets/storm-background.mp4" type="video/mp4" />
    </video>
    <div id="stormShade"></div>
    <div id="stormGrain"></div>
  </div>
  <canvas id="fx" aria-hidden="true"></canvas>
  <div id="flash" aria-hidden="true"></div>


  <audio id="music" loop preload="auto">
    <source src="/assets/background.mp3" type="audio/mpeg" />
  </audio>
    </>
  );
}
