import { describe, it, expect, beforeEach } from 'vitest';
import { useHistoryStore } from './history.store';
import { createEmptyScene, Scene } from '../engine/scene.types';

describe('History Store (Undo/Redo)', () => {
  
  beforeEach(() => {
    useHistoryStore.getState().clear();
  });

  const sceneA = createEmptyScene('1', 'Scene A', 100, 100);
  const sceneB = createEmptyScene('2', 'Scene B', 100, 100);
  const sceneC = createEmptyScene('3', 'Scene C', 100, 100);

  it('should initialize correctly', () => {
    const { init, present, past, future } = useHistoryStore.getState();
    init(sceneA);
    
    const state = useHistoryStore.getState();
    expect(state.present).toEqual(sceneA);
    expect(state.past).toHaveLength(0);
    expect(state.future).toHaveLength(0);
  });

  it('should push new states', () => {
    const store = useHistoryStore.getState();
    store.init(sceneA);
    
    store.push(sceneB);
    
    const state = useHistoryStore.getState();
    expect(state.present).toEqual(sceneB);
    expect(state.past).toHaveLength(1);
    expect(state.past[0]).toEqual(sceneA);
  });

  it('should undo', () => {
    const store = useHistoryStore.getState();
    store.init(sceneA);
    store.push(sceneB);
    
    const prev = store.undo();
    
    const state = useHistoryStore.getState();
    expect(prev).toEqual(sceneA);
    expect(state.present).toEqual(sceneA);
    expect(state.future).toHaveLength(1);
    expect(state.future[0]).toEqual(sceneB);
  });

  it('should redo', () => {
    const store = useHistoryStore.getState();
    store.init(sceneA);
    store.push(sceneB);
    store.undo();
    
    const next = store.redo();
    
    const state = useHistoryStore.getState();
    expect(next).toEqual(sceneB);
    expect(state.present).toEqual(sceneB);
    expect(state.future).toHaveLength(0);
  });

  it('should clear future when pushing new state after undo', () => {
    const store = useHistoryStore.getState();
    store.init(sceneA);
    store.push(sceneB); // Past: [A], Present: B
    store.undo();       // Past: [], Present: A, Future: [B]
    
    store.push(sceneC); // Past: [A], Present: C, Future: []
    
    const state = useHistoryStore.getState();
    expect(state.present).toEqual(sceneC);
    expect(state.future).toHaveLength(0);
    expect(state.past).toHaveLength(1);
    expect(state.past[0]).toEqual(sceneA);
  });
});
