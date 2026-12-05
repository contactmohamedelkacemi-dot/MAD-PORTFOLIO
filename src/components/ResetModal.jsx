export default function ResetModal() {
  return (
  <div className="modal" id="resetModal" role="dialog" aria-modal="true" aria-label="Reset progress">
    <div className="secret-box">
      <h3>RESET <span>PROGRESS?</span></h3>
      <p>This wipes everything saved in this browser: level and XP return to LVL 21, all achievements lock again, and every game's best score and best wave go back to zero. There is no undo.</p>
      <div className="modal-actions">
        <button className="btn-cancel" id="resetCancel" type="button">KEEP MY PROGRESS</button>
        <button className="btn-danger" id="resetConfirm" type="button">RESET EVERYTHING</button>
      </div>
    </div>
  </div>
  );
}
