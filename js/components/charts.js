// Chart.js Helper Helpers for ERP Dashboards (with zero-dependency SVG fallback)

export const Charts = {
  instances: {},

  destroy(canvasId) {
    if (this.instances[canvasId]) {
      if (typeof this.instances[canvasId].destroy === 'function') {
        this.instances[canvasId].destroy();
      }
      delete this.instances[canvasId];
    }
  },

  _esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  _fmtNum(n) {
    const num = Number(n) || 0;
    if (Math.abs(num) >= 100000) return `${(num / 1000).toFixed(0)}k`;
    if (Math.abs(num) >= 1000) return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}k`;
    return num % 1 === 0 ? String(num) : num.toFixed(1);
  },

  _renderSvgBarChart(canvas, labels, datasets, options = {}) {
    const parent = canvas?.parentElement;
    if (!parent) return null;

    const isHorizontal = options.indexAxis === 'y';
    const isStacked = Boolean(options.scales?.x?.stacked || options.scales?.y?.stacked);
    const width = Math.max(parent.clientWidth || 640, 320);
    const height = Math.max(parent.clientHeight || 260, 180);
    const showLegend = options.plugins?.legend?.display !== false && datasets.length > 1;
    const legendH = showLegend ? 24 : 0;

    if (isHorizontal) {
      const padL = 125;
      const padR = 56;
      const padT = 10 + legendH;
      const padB = 24;
      const plotW = Math.max(width - padL - padR, 80);
      const plotH = Math.max(height - padT - padB, 60);
      const maxVal = Math.max(1, ...datasets.flatMap(d => d.data.map(v => Number(v) || 0)));
      const rowH = plotH / Math.max(labels.length, 1);
      const barH = Math.max(6, Math.min(18, rowH * 0.65));

      let barsSvg = '';
      labels.forEach((lbl, i) => {
        const yCenter = padT + i * rowH + rowH / 2;
        const val = Number(datasets[0]?.data[i]) || 0;
        const w = (val / maxVal) * plotW;
        const color = datasets[0]?.backgroundColor || '#00A4B7';
        barsSvg += `
          <text x="${padL - 8}" y="${yCenter + 3.5}" text-anchor="end" font-size="10" font-weight="600" fill="#172B4D">${this._esc(lbl)}</text>
          <rect x="${padL}" y="${yCenter - barH / 2}" width="${Math.max(w, val > 0 ? 2 : 0)}" height="${barH}" rx="3" fill="${color}">
            <title>${this._esc(lbl)}: ${val.toLocaleString()}</title>
          </rect>
          <text x="${padL + w + 6}" y="${yCenter + 3.5}" font-size="10" font-family="monospace" fill="#5E6C84">${val.toLocaleString()}</text>
        `;
      });

      const gridSvg = [0, 0.25, 0.5, 0.75, 1].map(t => {
        const x = padL + t * plotW;
        const v = Math.round(maxVal * t);
        return `
          <line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="#F1F5F9" stroke-width="1"/>
          <text x="${x}" y="${padT + plotH + 14}" text-anchor="middle" font-size="9" fill="#5E6C84">${this._fmtNum(v)}</text>
        `;
      }).join('');

      parent.innerHTML = `<svg viewBox="0 0 ${width} ${height}" class="w-full h-full overflow-visible">${gridSvg}${barsSvg}</svg>`;
      return { destroy: () => {} };
    }

    const manyLabels = labels.length > 16;
    const padL = 48;
    const padR = 16;
    const padT = 14 + legendH;
    const padB = manyLabels ? 64 : 28;
    const plotW = Math.max(width - padL - padR, 80);
    const plotH = Math.max(height - padT - padB, 60);

    let maxVal = 1;
    if (isStacked) {
      for (let i = 0; i < labels.length; i++) {
        const sum = datasets.reduce((s, d) => s + (Number(d.data[i]) || 0), 0);
        if (sum > maxVal) maxVal = sum;
      }
    } else {
      maxVal = Math.max(1, ...datasets.flatMap(d => d.data.map(v => Number(v) || 0)));
    }

    const legendSvg = showLegend ? datasets.map((d, idx) => {
      const lx = padL + idx * 130;
      const color = Array.isArray(d.backgroundColor) ? d.backgroundColor[0] : (d.backgroundColor || '#00A4B7');
      return `<rect x="${lx}" y="4" width="10" height="10" rx="2" fill="${color}"/><text x="${lx + 14}" y="13" font-size="10" font-weight="600" fill="#42526E">${this._esc(d.label || '')}</text>`;
    }).join('') : '';

    const gridSvg = [0, 0.25, 0.5, 0.75, 1].map(t => {
      const y = padT + plotH - t * plotH;
      const v = maxVal * t;
      return `
        <line x1="${padL}" y1="${y}" x2="${padL + plotW}" y2="${y}" stroke="#F1F5F9" stroke-width="1"/>
        <text x="${padL - 6}" y="${y + 3}" text-anchor="end" font-size="9" fill="#5E6C84">${this._fmtNum(v)}</text>
      `;
    }).join('');

    const groupW = plotW / Math.max(labels.length, 1);
    let barsSvg = '';
    const labelStep = labels.length > 35 ? 2 : 1;

    labels.forEach((lbl, i) => {
      const gx = padL + i * groupW;
      if (isStacked) {
        const bw = Math.max(4, Math.min(28, groupW * 0.62));
        const bx = gx + (groupW - bw) / 2;
        let accY = padT + plotH;
        datasets.forEach(d => {
          const val = Number(d.data[i]) || 0;
          const bh = (val / maxVal) * plotH;
          accY -= bh;
          const color = Array.isArray(d.backgroundColor) ? d.backgroundColor[i % d.backgroundColor.length] : (d.backgroundColor || '#00A4B7');
          if (bh > 0.3) {
            barsSvg += `<rect x="${bx}" y="${accY}" width="${bw}" height="${bh}" rx="2" fill="${color}"><title>${this._esc(lbl)} (${this._esc(d.label || '')}): ${val.toLocaleString()}</title></rect>`;
          }
        });
      } else {
        const nDs = Math.max(datasets.length, 1);
        const totalBw = Math.min(36, groupW * 0.76);
        const bw = Math.max(2, (totalBw - (nDs - 1) * 2) / nDs);
        const startX = gx + (groupW - totalBw) / 2;
        datasets.forEach((d, di) => {
          const val = Number(d.data[i]) || 0;
          const bh = (val / maxVal) * plotH;
          const bx = startX + di * (bw + 2);
          const by = padT + plotH - bh;
          const color = Array.isArray(d.backgroundColor) ? d.backgroundColor[i % d.backgroundColor.length] : (d.backgroundColor || '#00A4B7');
          if (bh > 0.3) {
            barsSvg += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="2" fill="${color}"><title>${this._esc(lbl)} (${this._esc(d.label || '')}): ${val.toLocaleString()}</title></rect>`;
          }
        });
      }

      if (i % labelStep === 0) {
        const lx = gx + groupW / 2;
        const ly = padT + plotH + 12;
        if (manyLabels) {
          barsSvg += `<text x="${lx}" y="${ly}" text-anchor="end" font-size="8.5" fill="#5E6C84" transform="rotate(-40 ${lx} ${ly})">${this._esc(lbl)}</text>`;
        } else {
          barsSvg += `<text x="${lx}" y="${ly + 2}" text-anchor="middle" font-size="9.5" fill="#5E6C84">${this._esc(lbl)}</text>`;
        }
      }
    });

    parent.innerHTML = `<svg viewBox="0 0 ${width} ${height}" class="w-full h-full overflow-visible">${legendSvg}${gridSvg}${barsSvg}</svg>`;
    return { destroy: () => {} };
  },

  _renderSvgDonutChart(canvas, labels, data, bgColors, options = {}) {
    const parent = canvas?.parentElement;
    if (!parent) return null;

    const width = Math.max(parent.clientWidth || 320, 220);
    const height = Math.max(parent.clientHeight || 220, 160);
    const showLegend = options.plugins?.legend?.display !== false;
    const isPie = options.cutout === '0%';
    const total = Math.max(0.0001, data.reduce((s, v) => s + (Number(v) || 0), 0));
    const colors = bgColors || ['#00A4B7', '#006644', '#FF8B00', '#403294', '#DE350B'];

    const chartW = showLegend ? width * 0.52 : width;
    const cx = chartW / 2;
    const cy = height / 2;
    const r = Math.max(32, Math.min(chartW, height) / 2 - 12);
    const innerR = isPie ? 0 : r * 0.62;

    let angle = -Math.PI / 2;
    let paths = '';
    data.forEach((rawVal, i) => {
      const val = Number(rawVal) || 0;
      if (val <= 0) return;
      const slice = (val / total) * Math.PI * 2;
      const endAngle = angle + slice;
      const largeArc = slice > Math.PI ? 1 : 0;

      const x1 = cx + r * Math.cos(angle);
      const y1 = cy + r * Math.sin(angle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);

      let d;
      if (isPie) {
        d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
      } else {
        const ix1 = cx + innerR * Math.cos(endAngle);
        const iy1 = cy + innerR * Math.sin(endAngle);
        const ix2 = cx + innerR * Math.cos(angle);
        const iy2 = cy + innerR * Math.sin(angle);
        d = `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} L ${ix1} ${iy1} A ${innerR} ${innerR} 0 ${largeArc} 0 ${ix2} ${iy2} Z`;
      }
      const c = colors[i % colors.length];
      paths += `<path d="${d}" fill="${c}" stroke="#FFFFFF" stroke-width="2"><title>${this._esc(labels[i] || '')}: ${val.toLocaleString()}</title></path>`;
      angle = endAngle;
    });

    let legendSvg = '';
    if (showLegend) {
      const lx = chartW + 8;
      const startY = Math.max(14, (height - labels.length * 20) / 2);
      legendSvg = labels.map((lbl, i) => {
        const ly = startY + i * 20;
        const c = colors[i % colors.length];
        return `<rect x="${lx}" y="${ly}" width="10" height="10" rx="2" fill="${c}"/><text x="${lx + 16}" y="${ly + 9}" font-size="10.5" font-weight="600" fill="#42526E">${this._esc(lbl)}</text>`;
      }).join('');
    }

    parent.innerHTML = `<svg viewBox="0 0 ${width} ${height}" class="w-full h-full">${paths}${legendSvg}</svg>`;
    return { destroy: () => {} };
  },

  _renderSvgLineChart(canvas, labels, datasets) {
    const parent = canvas?.parentElement;
    if (!parent) return null;

    const width = Math.max(parent.clientWidth || 560, 280);
    const height = Math.max(parent.clientHeight || 220, 160);
    const padL = 44;
    const padR = 16;
    const padT = 28;
    const padB = 28;
    const plotW = Math.max(width - padL - padR, 80);
    const plotH = Math.max(height - padT - padB, 60);

    const allVals = datasets.flatMap(d => d.data.map(v => Number(v) || 0));
    const minVal = Math.min(...allVals);
    const maxVal = Math.max(...allVals, minVal + 1);

    let svg = '';
    [0, 0.5, 1].forEach(t => {
      const y = padT + plotH - t * plotH;
      const v = minVal + (maxVal - minVal) * t;
      svg += `<line x1="${padL}" y1="${y}" x2="${padL + plotW}" y2="${y}" stroke="#F1F5F9"/><text x="${padL - 6}" y="${y + 3}" text-anchor="end" font-size="9" fill="#5E6C84">${v.toFixed(1)}</text>`;
    });

    datasets.forEach((d, di) => {
      const color = d.borderColor || '#00A4B7';
      const pts = labels.map((_, i) => {
        const x = padL + (i / Math.max(labels.length - 1, 1)) * plotW;
        const val = Number(d.data[i]) || 0;
        const y = padT + plotH - ((val - minVal) / (maxVal - minVal)) * plotH;
        return `${x},${y}`;
      }).join(' ');
      svg += `<polyline fill="none" stroke="${color}" stroke-width="2" points="${pts}"/>`;
      const lx = padL + di * 150;
      svg += `<rect x="${lx}" y="4" width="12" height="3" fill="${color}"/><text x="${lx + 16}" y="9" font-size="10" fill="#42526E">${this._esc(d.label || '')}</text>`;
    });

    labels.forEach((lbl, i) => {
      const x = padL + (i / Math.max(labels.length - 1, 1)) * plotW;
      svg += `<text x="${x}" y="${padT + plotH + 15}" text-anchor="middle" font-size="9.5" fill="#5E6C84">${this._esc(lbl)}</text>`;
    });

    parent.innerHTML = `<svg viewBox="0 0 ${width} ${height}" class="w-full h-full">${svg}</svg>`;
    return { destroy: () => {} };
  },

  renderLineChart(canvasId, labels, datasets, options = {}) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    if (typeof window.Chart === 'undefined') {
      const chart = this._renderSvgLineChart(ctx, labels, datasets);
      this.instances[canvasId] = chart;
      return chart;
    }

    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: datasets.map(d => ({
          tension: 0.35,
          borderWidth: 2,
          pointRadius: 3,
          pointHoverRadius: 5,
          ...d
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 12,
              font: { size: 11, family: 'Noto Sans' },
              color: '#42526E'
            }
          },
          tooltip: {
            backgroundColor: '#172B4D',
            titleFont: { size: 12, family: 'Noto Sans', weight: 'bold' },
            bodyFont: { size: 11, family: 'Noto Sans' },
            padding: 8,
            cornerRadius: 4
          }
        },
        scales: {
          x: {
            grid: { color: '#EBECF0' },
            ticks: { color: '#6B778C', font: { size: 10, family: 'Noto Sans' } }
          },
          y: {
            grid: { color: '#EBECF0' },
            ticks: { color: '#6B778C', font: { size: 10, family: 'Noto Sans' } }
          }
        },
        ...options
      }
    });

    this.instances[canvasId] = chart;
    return chart;
  },

  renderBarChart(canvasId, labels, datasets, options = {}) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    if (typeof window.Chart === 'undefined') {
      const chart = this._renderSvgBarChart(ctx, labels, datasets, options);
      this.instances[canvasId] = chart;
      return chart;
    }

    const chart = new Chart(ctx, {
      type: 'bar',
      data: { labels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 12,
              font: { size: 11, family: 'Noto Sans' },
              color: '#42526E'
            }
          },
          tooltip: {
            backgroundColor: '#172B4D',
            padding: 8,
            cornerRadius: 4
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#6B778C', font: { size: 10 } }
          },
          y: {
            grid: { color: '#EBECF0' },
            ticks: { color: '#6B778C', font: { size: 10 } }
          }
        },
        ...options
      }
    });

    this.instances[canvasId] = chart;
    return chart;
  },

  renderDonutChart(canvasId, labels, data, bgColors, options = {}) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    if (typeof window.Chart === 'undefined') {
      const chart = this._renderSvgDonutChart(ctx, labels, data, bgColors, options);
      this.instances[canvasId] = chart;
      return chart;
    }

    const chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: bgColors || ['#0284C7', '#36B37E', '#0EA5E9', '#6554C0', '#00B8D9'],
          borderWidth: 2,
          borderColor: '#FFFFFF'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: {
            position: 'right',
            labels: {
              boxWidth: 10,
              font: { size: 11, family: 'Noto Sans' },
              color: '#42526E'
            }
          }
        },
        ...options
      }
    });

    this.instances[canvasId] = chart;
    return chart;
  }
};
