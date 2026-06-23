import React from "react";
import "../components/Modal.css";

function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <div className="modal-title-underline"></div>
        </div>
        
        <div className="modal-content">
          {children}
        </div>
      </div>
    </div>
  );
}


export default Modal;