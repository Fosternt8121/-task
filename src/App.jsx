/* ===== Monthly Boss ===== */
.boss-card {
  background: var(--surface);
  border: 1px solid rgba(239, 68, 68, 0.35);
  border-radius: var(--radius);
  padding: 18px 20px;
  margin-bottom: 20px;
  box-shadow: 0 4px 20px rgba(239, 68, 68, 0.1);
}

.boss-defeated {
  border-color: rgba(16, 185, 129, 0.45);
  box-shadow: 0 4px 20px rgba(16, 185, 129, 0.12);
}

.boss-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
  flex-wrap: wrap;
  gap: 8px;
}

.boss-title {
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  color: #f87171;
  letter-spacing: 0.5px;
}

.boss-defeated .boss-title {
  color: #34d399;
}

.boss-name {
  font-size: 16px;
  font-weight: 800;
  color: var(--text);
}

.boss-desc {
  font-size: 13px;
  color: var(--text-dim);
  margin-bottom: 12px;
}

.boss-hp-bar {
  height: 10px;
  background: var(--surface-hover);
  border-radius: 99px;
  overflow: hidden;
  margin-bottom: 8px;
}

.boss-hp-fill {
  height: 100%;
  background: linear-gradient(90deg, #ef4444, #f97316);
  border-radius: 99px;
  transition: width 0.4s ease;
}

.boss-defeated .boss-hp-fill {
  background: linear-gradient(90deg, #10b981, #34d399);
}

.boss-footer {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-dim);
  font-weight: 600;
}
