'use client';

import { useState, useRef } from 'react';
import styles from './ControlPanel3D.module.css';

export default function ControlPanel3D() {
  const [rot, setRot] = useState({ x: -16, y: 24 });
  const stageRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setRot({
      x: -16 - ny * 32,
      y: 24 + nx * 42,
    });
  };

  const handleMouseLeave = () => {
    setRot({ x: -16, y: 24 });
  };

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Interactive 3D Industrial Control Module"
    >
      <div
        className={styles.assembly}
        style={{
          transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
        }}
      >
        <div className={`${styles.face} ${styles.back}`} />
        <div className={`${styles.face} ${styles.left}`} />
        <div className={`${styles.face} ${styles.right}`} />
        <div className={`${styles.face} ${styles.top}`} />
        <div className={`${styles.face} ${styles.bottom}`} />

        {/* Internal 3D rotating copper-gold insulation coil */}
        <div className={styles.coreRing} />

        {/* Front Glass Panel */}
        <div className={`${styles.face} ${styles.front}`}>
          <div className={styles.coreInner}>36kV</div>
          <div className={styles.ledRow}>
            <span className={styles.led} />
            <span className={`${styles.led} ${styles.ledAmber}`} />
            <span className={styles.led} />
          </div>
        </div>
      </div>

      <span className={styles.caption}>Interactive 3D Module</span>
    </div>
  );
}
