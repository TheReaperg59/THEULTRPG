import React, { memo, useMemo, useCallback, lazy, Suspense } from 'react';
import { LoadingSpinner } from './VisualEffects';

// ============================================================================
// 🚀 PERFORMANCE OPTIMIZATION SYSTEM
// ============================================================================

// Lazy loading for heavy components
export const LazyComponents = {
  RelationshipNetwork: lazy(() => import('./RelationshipNetwork')),
  AIAnalyticsDashboard: lazy(() => import('./AIAnalyticsDashboard')),
  UltraAdvancedFeatures: lazy(() => import('./UltraAdvancedFeatures')),
  MiniGamesCollection: lazy(() => import('./MiniGamesCollection')),
  CareerProgressionSystem: lazy(() => import('./CareerProgressionSystem'))
};

// Performance monitoring hook
export function usePerformanceMonitor() {
  const [metrics, setMetrics] = React.useState({
    renderTime: 0,
    componentCount: 0,
    memoryUsage: 0
  });

  React.useEffect(() => {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry) => {
        if (entry.entryType === 'measure') {
          setMetrics(prev => ({
            ...prev,
            renderTime: entry.duration
          }));
        }
      });
    });

    observer.observe({ entryTypes: ['measure'] });
    return () => observer.disconnect();
  }, []);

  return metrics;
}

// Memoized component wrapper
export function withMemoization<T extends Record<string, any>>(
  Component: React.ComponentType<T>
) {
  return memo(Component, (prevProps, nextProps) => {
    return Object.keys(prevProps).every(key => 
      prevProps[key] === nextProps[key]
    );
  });
}

// Virtual scrolling for large lists
export function VirtualizedList<T>({ 
  items, 
  itemHeight, 
  containerHeight, 
  renderItem 
}: {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  renderItem: (item: T, index: number) => React.ReactNode;
}) {
  const [scrollTop, setScrollTop] = React.useState(0);
  
  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(containerHeight / itemHeight) + 1,
      items.length
    );
    
    return items.slice(startIndex, endIndex).map((item, index) => ({
      item,
      index: startIndex + index
    }));
  }, [items, scrollTop, itemHeight, containerHeight]);

  return (
    <div 
      style={{ height: containerHeight, overflow: 'auto' }}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
    >
      <div style={{ height: items.length * itemHeight, position: 'relative' }}>
        {visibleItems.map(({ item, index }) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: index * itemHeight,
              width: '100%',
              height: itemHeight
            }}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>
    </div>
  );
}

// Optimized loading wrapper
export function OptimizedLoader({ children, fallback }: { 
  children: React.ReactNode; 
  fallback?: React.ReactNode;
}) {
  return (
    <Suspense fallback={fallback || <LoadingSpinner />}>
      {children}
    </Suspense>
  );
}