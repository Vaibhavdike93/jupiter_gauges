import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ToleranceWidget({ onOpenQuote }) {
  const [gaugeType, setGaugeType] = useState('hole');
  const [nominalSize, setNominalSize] = useState('25');
  const [toleranceClass, setToleranceClass] = useState('H7');

  const calculateLimits = () => {
    const size = parseFloat(nominalSize) || 25;
    let goLimit = size;
    let noGoLimit = size;
    let toleranceDesc = '';
    let toleranceBand = '';

    if (gaugeType === 'hole') {
      if (toleranceClass === 'H7') {
        const tol = size <= 18 ? 0.018 : size <= 30 ? 0.021 : size <= 50 ? 0.025 : 0.030;
        goLimit = size.toFixed(3);
        noGoLimit = (size + tol).toFixed(3);
        toleranceBand = `+${(tol * 1000).toFixed(0)} µm / 0 µm`;
        toleranceDesc = 'Standard Clearance & Location Fit Bore (IS:3455 / ISO 286)';
      } else if (toleranceClass === 'H8') {
        const tol = size <= 18 ? 0.027 : size <= 30 ? 0.033 : size <= 50 ? 0.039 : 0.046;
        goLimit = size.toFixed(3);
        noGoLimit = (size + tol).toFixed(3);
        toleranceBand = `+${(tol * 1000).toFixed(0)} µm / 0 µm`;
        toleranceDesc = 'Precision Reamed Bore Fit';
      } else if (toleranceClass === 'H9') {
        const tol = size <= 18 ? 0.043 : size <= 30 ? 0.052 : size <= 50 ? 0.062 : 0.074;
        goLimit = size.toFixed(3);
        noGoLimit = (size + tol).toFixed(3);
        toleranceBand = `+${(tol * 1000).toFixed(0)} µm / 0 µm`;
        toleranceDesc = 'Standard Machined Bore Fit';
      }
    } else {
      if (toleranceClass === 'h6') {
        const tol = size <= 18 ? 0.011 : size <= 30 ? 0.013 : size <= 50 ? 0.016 : 0.019;
        goLimit = size.toFixed(3);
        noGoLimit = (size - tol).toFixed(3);
        toleranceBand = `0 µm / -${(tol * 1000).toFixed(0)} µm`;
        toleranceDesc = 'Precision Ground Shaft / Bearing Journal (IS:3485 / ISO 286)';
      } else if (toleranceClass === 'g6') {
        const ei = size <= 18 ? 0.007 : size <= 30 ? 0.009 : 0.011;
        const es = size <= 18 ? 0.018 : size <= 30 ? 0.022 : 0.027;
        goLimit = (size - ei).toFixed(3);
        noGoLimit = (size - es).toFixed(3);
        toleranceBand = `-${(ei * 1000).toFixed(0)} µm / -${(es * 1000).toFixed(0)} µm`;
        toleranceDesc = 'Sliding Clearance Fit Journal';
      } else if (toleranceClass === 'f7') {
        const ei = size <= 18 ? 0.016 : size <= 30 ? 0.020 : 0.025;
        const es = size <= 18 ? 0.034 : size <= 30 ? 0.041 : 0.050;
        goLimit = (size - ei).toFixed(3);
        noGoLimit = (size - es).toFixed(3);
        toleranceBand = `-${(ei * 1000).toFixed(0)} µm / -${(es * 1000).toFixed(0)} µm`;
        toleranceDesc = 'Close Running Fit Journal for Rotating Shafts';
      }
    }

    return { goLimit, noGoLimit, toleranceDesc, toleranceBand };
  };

  const { goLimit, noGoLimit, toleranceDesc, toleranceBand } = calculateLimits();

  return (
    <div className="tolerance-card">
      <div className="tolerance-header">
        <div>
          <span className="section-tag" style={{ marginBlockEnd: '8px' }}>
            Engineering Reference Utility
          </span>
          <h3 style={{ fontSize: '1.35rem', color: 'var(--color-heading)', margin: 0 }}>
            ISO 286 Gauge Limit &amp; Tolerance Calculator
          </h3>
        </div>
        <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--color-corporate-grey)' }}>
          IS:3455 / DIN 2245 / ISO 286-2
        </div>
      </div>

      <div className="tolerance-inputs">
        <div>
          <label className="form-label">Component Feature</label>
          <div className="tolerance-toggle">
            <button
              type="button"
              onClick={() => { setGaugeType('hole'); setToleranceClass('H7'); }}
              className={`tolerance-toggle-btn ${gaugeType === 'hole' ? 'is-active' : ''}`}
            >
              Internal Bore (Plug)
            </button>
            <button
              type="button"
              onClick={() => { setGaugeType('shaft'); setToleranceClass('h6'); }}
              className={`tolerance-toggle-btn ${gaugeType === 'shaft' ? 'is-active' : ''}`}
            >
              External Shaft (Ring)
            </button>
          </div>
        </div>

        <div>
          <label className="form-label" htmlFor="tol-nominal-size">Nominal Diameter (mm)</label>
          <input
            id="tol-nominal-size"
            type="number"
            min="1"
            max="300"
            step="0.001"
            value={nominalSize}
            onChange={(e) => setNominalSize(e.target.value)}
            className="form-input tabular-nums"
            style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}
          />
        </div>

        <div>
          <label className="form-label" htmlFor="tol-class-select">Tolerance Class</label>
          <select
            id="tol-class-select"
            value={toleranceClass}
            onChange={(e) => setToleranceClass(e.target.value)}
            className="form-select"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {gaugeType === 'hole' ? (
              <>
                <option value="H7">Class H7 (Precision Bore)</option>
                <option value="H8">Class H8 (Standard Bore)</option>
                <option value="H9">Class H9 (Commercial Bore)</option>
              </>
            ) : (
              <>
                <option value="h6">Class h6 (Precision Ground Shaft)</option>
                <option value="g6">Class g6 (Sliding Fit)</option>
                <option value="f7">Class f7 (Close Running Fit)</option>
              </>
            )}
          </select>
        </div>
      </div>

      <div className="tolerance-readout">
        <div>
          <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--color-success)', fontWeight: 700, textTransform: 'uppercase' }}>
            ● GO Gauge Limit
          </div>
          <div className="tabular-nums" style={{ fontSize: '1.45rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-heading)' }}>
            Ø {goLimit} mm
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--color-corporate-grey)' }}>
            Maximum Material Condition (MMC)
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--color-error)', fontWeight: 700, textTransform: 'uppercase' }}>
            ● NO-GO Gauge Limit
          </div>
          <div className="tabular-nums" style={{ fontSize: '1.45rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-heading)' }}>
            Ø {noGoLimit} mm
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--color-corporate-grey)' }}>
            Least Material Condition (LMC)
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.76rem', color: 'var(--color-corporate-grey)', fontWeight: 600 }}>
            Tolerance Band:{' '}
            <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-heading)' }}>
              {toleranceBand}
            </span>
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--color-body-text)', fontWeight: 500, marginBlockStart: '4px' }}>
            {toleranceDesc}
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={() => {
              const specString = `Ø ${nominalSize} mm ${toleranceClass} (GO: ${goLimit} mm / NO-GO: ${noGoLimit} mm)`;
              const pName = gaugeType === 'hole' ? 'Plain Plug Gauges (GO / NO-GO)' : 'Plain Ring Gauges';
              onOpenQuote(pName, specString);
            }}
            className="btn btn-primary btn-sm btn-block"
          >
            Enquire for this Dimension <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
