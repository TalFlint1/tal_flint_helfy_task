import React, { useState, useRef, useEffect, useMemo } from 'react';
import TaskItem from './TaskItem';
import '../styles/TaskList.css';

function TaskList({ tasks, onUpdate, onDelete, onToggle }) {
  const viewportRef = useRef(null);
  const [isInteracting, setIsInteracting] = useState(false);

  const cardWidth = 400;
  const gap = 32;

  // Render tasks for infinite loop effect
  const renderCount = useMemo(() => {
    if (tasks.length <= 1) return tasks.length;
    return tasks.length * 3;
  }, [tasks.length]);

  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;

    // Start in the middle for infinite loop
    const third = vp.scrollWidth / 3;
    vp.scrollLeft = third;

    let dragging = false;
    let startX = 0;
    let startScroll = 0;

    const onDown = (e) => {
      dragging = true;
      setIsInteracting(true);
      startX = (e.touches ? e.touches[0].pageX : e.pageX) - vp.offsetLeft;
      startScroll = vp.scrollLeft;
      vp.style.cursor = 'grabbing';
    };

    const onMove = (e) => {
      if (!dragging) return;
      e.preventDefault();
      const x = (e.touches ? e.touches[0].pageX : e.pageX) - vp.offsetLeft;
      const walk = x - startX;
      vp.scrollLeft = startScroll - walk;

      // Loop: reset to middle if needed
      const third = vp.scrollWidth / 3;
      if (vp.scrollLeft < third / 2) vp.scrollLeft += third;
      if (vp.scrollLeft > third * 1.5) vp.scrollLeft -= third;
    };

    const onUp = () => {
      dragging = false;
      setIsInteracting(false);
      vp.style.cursor = '';
    };

    vp.addEventListener('mousedown', onDown);
    vp.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);

    vp.addEventListener('touchstart', onDown, { passive: false });
    vp.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onUp);

    return () => {
      vp.removeEventListener('mousedown', onDown);
      vp.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      vp.removeEventListener('touchstart', onDown);
      vp.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [renderCount]);

  if (tasks.length === 0) return <div className="empty-carousel">No tasks yet</div>;

  const scrollByCards = (n) => {
    const vp = viewportRef.current;
    if (!vp) return;
    const delta = n * (cardWidth + gap);
    vp.scrollBy({ left: delta, behavior: 'smooth' });

    // Loop fix
    setTimeout(() => {
      const third = vp.scrollWidth / 3;
      if (vp.scrollLeft < third / 2) {
        vp.style.scrollBehavior = 'auto';
        vp.scrollLeft += third;
        vp.style.scrollBehavior = 'smooth';
      } else if (vp.scrollLeft > third * 1.5) {
        vp.style.scrollBehavior = 'auto';
        vp.scrollLeft -= third;
        vp.style.scrollBehavior = 'smooth';
      }
    }, 300);
  };

  return (
    <div className="carousel-wrapper">
      {tasks.length > 1 && (
        <button
          className="carousel-nav prev"
          onClick={() => scrollByCards(-1)}
          aria-label="Previous task"
        >
          ‹
        </button>
      )}

      <div className="carousel-viewport" ref={viewportRef}>
        <div className="carousel-track" style={{ gap }}>
          {Array.from({ length: renderCount }).map((_, i) => {
            const task = tasks[i % tasks.length];
            return (
              <div
                className="carousel-card"
                key={`${task.id}-${i}`}
                style={{ flex: `0 0 ${cardWidth}px` }}
              >
                <TaskItem
                  task={task}
                  onUpdate={onUpdate}
                  onDelete={onDelete}
                  onToggle={onToggle}
                />
              </div>
            );
          })}
        </div>
      </div>

      {tasks.length > 1 && (
        <button
          className="carousel-nav next"
          onClick={() => scrollByCards(1)}
          aria-label="Next task"
        >
          ›
        </button>
      )}
    </div>
  );
}

export default TaskList;