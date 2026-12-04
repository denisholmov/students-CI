// Эталонный набор тестов (Vitest + Testing Library).
// Запуск: npm test
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import App from './App.jsx';

describe('App', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('рендерит заголовок и начальные значения градиента', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Генератор градиентов' })).toBeTruthy();
    expect(screen.getByTestId('color-1').textContent).toBe('#ff6b6b');
    expect(screen.getByTestId('color-2').textContent).toBe('#4ecdc4');
    expect(screen.getByTestId('gradient-css').textContent).toBe(
      'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
    );
  });

  it('по клику на кнопку генерирует новый градиент', () => {
    // Фиксируем Math.random, чтобы результат был предсказуемым:
    // 0   -> цвет #000000
    // 0.5 -> цвет #7fffff
    // 0.5 -> угол 180
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.5);

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Новый градиент' }));

    expect(screen.getByTestId('color-1').textContent).toBe('#000000');
    expect(screen.getByTestId('color-2').textContent).toBe('#7fffff');
    expect(screen.getByTestId('gradient-css').textContent).toBe(
      'linear-gradient(180deg, #000000, #7fffff)',
    );
  });

  it('генерирует цвета и угол в корректном формате', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Новый градиент' }));

    const color1 = screen.getByTestId('color-1').textContent;
    const color2 = screen.getByTestId('color-2').textContent;
    const css = screen.getByTestId('gradient-css').textContent;

    expect(color1).toMatch(/^#[0-9a-f]{6}$/);
    expect(color2).toMatch(/^#[0-9a-f]{6}$/);
    expect(css).toMatch(new RegExp(`^linear-gradient\\(\\d{1,3}deg, ${color1}, ${color2}\\)$`));
  });
});
