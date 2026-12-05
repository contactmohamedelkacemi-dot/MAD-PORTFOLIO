export default function ShadowProtocol() {
  return (
  <div id="shadowOverlay" role="alert" aria-live="assertive" hidden>
    <div className="shadow-panel">
      <div className="shadow-head"><span>SYS.ALERT // LOBBY.SEC</span><span>REC &#9679;</span></div>
      <div className="shadow-body">
        <strong>UNAUTHORIZED INTERACTION DETECTED</strong>
        <div className="shadow-rule"></div>
        <p className="shadow-big" id="shadowWarningText">You tapped the portrait five times. Bold move. Terrible judgement.</p>
        <p className="shadow-sub">&gt; shadow_protocol: ENGAGED — duration 20s<br />&gt; storm_gain: +40% &nbsp;·&nbsp; subject: UNDER OBSERVATION</p>
      </div>
      <div className="shadow-foot"><span>EVENT: PORTRAIT_TAMPER</span><span>THREAT: LOW</span><span>DIGNITY: COMPROMISED</span></div>
    </div>
  </div>
  );
}
