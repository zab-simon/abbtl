// Транспорт игры. Интерфейс один для всех режимов:
//   getState()          → текущее состояние
//   dispatch(action)    → { error, events }   (action = { type, playerId, ... })
//   subscribe(fn)       → fn(state, events, action) после каждого изменения; возвращает отписку
//
// LocalGame — всё на одном устройстве (версия 1).
// Для игры по сети (дома или через интернет) добавляется RemoteGame с тем же интерфейсом:
// он отправляет action на сервер (WebSocket), а сервер-хост вызывает тот же applyAction
// и рассылает новое состояние всем. Движок и интерфейс при этом не меняются.
import { applyAction } from '../core/engine.js';

export const UNDO_LIMIT = 5;

export class LocalGame {
  constructor(state, history = []) {
    this.state = state;
    this.undoStack = [];        // последние состояния до действий — для отмены (до UNDO_LIMIT шагов)
    this.history = history;     // все применённые действия — для журнала и воспроизведения ошибок
    this.listeners = new Set();
  }
  getState() { return this.state; }
  dispatch(action) {
    const { state, events, error } = applyAction(this.state, action);
    if (error) return { error, events: [] };
    this.undoStack.push({ state: this.state, historyLength: this.history.length });
    if (this.undoStack.length > UNDO_LIMIT) this.undoStack.shift();
    this.state = state;
    this.history.push(action);
    if (this.history.length > 5000) this.history.splice(0, this.history.length - 5000);
    for (const fn of this.listeners) fn(state, events, action);
    return { error: null, events };
  }
  subscribe(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  canUndo() { return this.undoStack.length; }
  // Отменить последнее действие: состояние (вместе с генератором случайностей) возвращается назад,
  // поэтому повторный бросок даст тот же результат — переиграть кубик отменой нельзя.
  undo() {
    const prev = this.undoStack.pop();
    if (!prev) return false;
    this.history.length = prev.historyLength;
    this.replace(prev.state);
    return true;
  }
  // Полная замена состояния (синхронизация с хостом или загрузка).
  replace(state) { this.state = state; for (const fn of this.listeners) fn(state, [], null); }
}
