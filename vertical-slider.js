// Vertical slider code for Tilda Zero Block
// Integrates images from separate records into a shape and enables
// auto-scrolling on hover with 10px gaps (after scaling)

(function() {
  const shapeSelector = '.tn-elem__12203376161755226965770';
  const imageRecs = ['#rec1222691901', '#rec1222692286', '#rec1222692291'];
  const GAP = 10; // desired gap in pixels after scaling

  function getScale(elem) {
    const st = window.getComputedStyle(elem);
    const tr = st.transform || st.webkitTransform;
    if (!tr || tr === 'none') return 1;
    const m = tr.match(/matrix\(([^)]+)\)/);
    if (!m) return 1;
    const values = m[1].split(',');
    return parseFloat(values[0]) || 1;
  }

  function buildSlider() {
    const shape = document.querySelector(shapeSelector);
    if (!shape) return;

    // create inner container
    const slider = document.createElement('div');
    slider.className = 'custom-vertical-slider';
    shape.innerHTML = '';
    shape.appendChild(slider);

    // move images from records into slider
    imageRecs.forEach(rec => {
      const img = document.querySelector(rec + ' img');
      if (img) {
        const clone = img.cloneNode(true);
        clone.style.width = '100%';
        clone.style.display = 'block';
        slider.appendChild(clone);
        const recElem = document.querySelector(rec);
        if (recElem) recElem.style.display = 'none';
      }
    });

    const artboard = shape.closest('.t396__artboard') || document.body;

    function updateGap() {
      const scale = getScale(artboard);
      slider.style.gap = (GAP / scale) + 'px';
      const distance = slider.scrollHeight - shape.clientHeight;
      slider.style.setProperty('--scroll-distance', distance + 'px');
    }

    updateGap();
    window.addEventListener('resize', updateGap);

    let animId;
    function step() {
      const dist = parseFloat(slider.style.getPropertyValue('--scroll-distance')) || 0;
      slider.style.transform = `translateY(${-dist}px)`;
      animId = requestAnimationFrame(step);
    }

    function start() {
      slider.style.transition = 'transform 10s linear';
      step();
    }

    function stop() {
      cancelAnimationFrame(animId);
      slider.style.transition = '';
      slider.style.transform = 'translateY(0)';
    }

    shape.addEventListener('mouseenter', start);
    shape.addEventListener('mouseleave', stop);
  }

  document.addEventListener('DOMContentLoaded', buildSlider);
})();

/* CSS to include in the project:
.tn-elem__12203376161755226965770 {
  overflow: hidden;
  position: relative;
}

.custom-vertical-slider {
  display: flex;
  flex-direction: column;
  position: absolute;
  inset: 0;
  gap: var(--gap, 10px);
  transition: transform 0s;
}
*/
