// src/components/MobileJoystick.jsx
import React, { useRef, useState } from 'react';

const EDGE_MARGIN = 12;

const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));

const MobileJoystick = ({ onPrevious, onNext, onScrollUp, onScrollDown }) => {
  const joystickRef = useRef(null);
  const removeTargetRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, startLeft: 0, startTop: 0 });
  const overRemoveRef = useRef(false);
  const [position, setPosition] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [overRemove, setOverRemove] = useState(false);
  const [removed, setRemoved] = useState(false);

  const isOverRemoveTarget = (clientX, clientY) => {
    const target = removeTargetRef.current;
    if (!target) return false;
    const rect = target.getBoundingClientRect();
    return (
      clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom
    );
  };

  const handlePointerDown = (event) => {
    const joystick = joystickRef.current;
    if (!joystick) return;

    event.preventDefault();
    const rect = joystick.getBoundingClientRect();

    dragRef.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      startLeft: rect.left,
      startTop: rect.top
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setPosition({ left: rect.left, top: rect.top });
    setDragging(true);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    const joystick = joystickRef.current;
    if (!drag.active || !joystick) return;

    const maxLeft = window.innerWidth - joystick.offsetWidth - EDGE_MARGIN;
    const maxTop = window.innerHeight - joystick.offsetHeight - EDGE_MARGIN;
    const isOver = isOverRemoveTarget(event.clientX, event.clientY);

    overRemoveRef.current = isOver;
    setOverRemove(isOver);
    setPosition({
      left: clamp(drag.startLeft + event.clientX - drag.startX, EDGE_MARGIN, maxLeft),
      top: clamp(drag.startTop + event.clientY - drag.startY, EDGE_MARGIN, maxTop)
    });
  };

  const endDrag = (event) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;

    if (event?.currentTarget?.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (overRemoveRef.current) {
      setRemoved(true);
      setPosition(null);
    }

    overRemoveRef.current = false;
    setOverRemove(false);
    setDragging(false);
  };

  const positionStyle = position
    ? {
        left: `${position.left}px`,
        top: `${position.top}px`,
        right: 'auto',
        bottom: 'auto'
      }
    : undefined;

  if (removed) {
    return (
      <button
        type="button"
        className="joystick-restore"
        onClick={() => setRemoved(false)}
        aria-label="Show joystick"
        title="Show joystick"
      >
        <i className="fas fa-gamepad"></i>
      </button>
    );
  }

  return (
    <>
      <div ref={joystickRef} className="mobile-joystick" style={positionStyle} aria-label="Page controls">
        <button type="button" className="joy-btn joy-up" onClick={onScrollUp} aria-label="Scroll up">
          <i className="fas fa-chevron-up"></i>
        </button>
        <button type="button" className="joy-btn joy-left" onClick={onPrevious} aria-label="Previous section">
          <i className="fas fa-chevron-left"></i>
        </button>
        <span
          className={`joy-center ${dragging ? 'dragging' : ''}`}
          aria-hidden="true"
          title="Drag to move"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onDoubleClick={() => setPosition(null)}
        >
          <i className="fas fa-gamepad"></i>
        </span>
        <button type="button" className="joy-btn joy-right" onClick={onNext} aria-label="Next section">
          <i className="fas fa-chevron-right"></i>
        </button>
        <button type="button" className="joy-btn joy-down" onClick={onScrollDown} aria-label="Scroll down">
          <i className="fas fa-chevron-down"></i>
        </button>
      </div>

      <div
        ref={removeTargetRef}
        className={`joystick-remove-target ${dragging ? 'active' : ''} ${overRemove ? 'over' : ''}`}
        aria-hidden="true"
      >
        <i className="fas fa-times"></i>
      </div>
    </>
  );
};

export default MobileJoystick;
